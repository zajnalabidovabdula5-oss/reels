const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(let f of [600,800,900])GlobalFonts.registerFromPath(f+'.ttf','M'+f)
const c=createCanvas(720,1280),g=c.getContext('2d'),I='#112d29',A='#12664e',D='#275048',G='#547128',T='#17655a',W='#fff7da',Y='#ffbf2c',O='#e98913',B='#bce4ab',pi=Math.PI,{cos,sin}=Math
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
function drop(x,y,s){place(x,y,s,0,()=>{path('M0 -72 C-20 -32 -55 -8 -55 20 A55 55 0 0 0 55 20 Q55 3 0 -72','#63bccc',6);oval(-25,13,9,17,W)})}
const lime='#96ca52',gel='#bdf7de',red='#bc482f'
function blade(x,y,s,r,C){
 place(x,y,s,r,()=>{
 path('M0 0Q-101 -9 -6 -356 Q30 -259 47 -133 Q72 -5 0 0',C,5)
 path('M0 -7Q-38 -83 -6 -341Q2 -179 36 -82Q44 -12 0 -7','#163b353e')
 for(let j=0;j<7;j++){
 let z=j*37
 oval(9*sin(j*13)-16,-56-z,5-j*.48,9-j*.86,'#fffdd990')
 for(let k of [-1,1])place(k*(44-5.3*j),-76-z,.91-j*.06,0,()=>{g.scale(k,1);path('M-3 5L12 -14L-5 -9',W,1.8)})}
 })}
function plant(x,y,s){place(x,y,s,0,()=>{
 for(let z of [0,-1,1,-2,2,-3,3])blade(0,0,1.17-.133*Math.abs(z),z*.363+.02*sin(t+z),[A,'#59ae61','#89c952','#43a773'][Math.abs(z)])
 for(let z of [-1,1])blade(0,3,.55,z*.55,lime)
 path('M-124 -4L-95 110 Q-95 125 -73 125 L73 125Q95 125 95 110L124 -4Z','#d96b3d',6)
 path('M-99 30L-80 104L-65 104L-84 30Z','#faab66')
 box(0,3,277,49,13,'#fa9556',6);path('M-96 61L-63 95L-30 61L0 95L33 61L66 95L97 61',null,7,W)
 })}
function slice(x,y,s,r=0){place(x,y,s,r,()=>{
 let outline='M-185 29 Q-122 -114 -13 -88 Q116 -106 185 29 Q24 98 -185 29Z'
 path('M-185 29L-156 113 Q20 174 194 83L185 29Z',A,6)
 path(outline,lime,6)
 place(1,1,.87,0,()=>path(outline,Y))
 place(2,1,.76,0,()=>path(outline,gel,3,T))
 path('M-83 -21Q-44 -52 -12 -43',null,12,'white')
 for(let j=0;j<6;j++)oval(j*48-119,84+15*cos(j-2),7,5,'#90c980')
 })}
function book(x,y,s){place(x,y,s,0,()=>{
 box(0,12,243,302,17,I);box(0,6,232,290,13,W);box(0,-11,238,290,14,A,6)
 path('M-90 -150V129',null,8,I);box(13,-8,169,246,6,Y);box(13,-8,160,237,6,T)
 for(let z of [-1,1])place(12,0,1,z*.52,()=>box(0,0,101,101,6,Y))
 oval(13,0,50,50,A);for(let z of [0,1,-1])blade(14,32,.19,z*.47,lime)})}
function warning(x,y,s){place(x,y,s,0,()=>{path('M-85 62L-5 -85Q0 -96 7 -85L86 62Q95 77 76 77H-76Q-96 77 -85 62',Y,6);txt('!',0,53,98,I,900)})}
function art(){
 let f=sin(t*1.65),a=pop(.25),b=pop(1.48)
 oval(360,626,250,242,'#ffffe876')
 if(i===0||i===13){
 box(360,1113,740,440,0,A,5);oval(360,846,201,21,'#17433233')
 plant(360,724+4*f,.93+.025*e(t/2))
 if(i===13)slice(475,788,b*.59,.1)
 for(let j=0;j<6;j++)sparkle(360+247*cos(j*pi/3+.26),602+234*sin(j*pi/3+.26),.8)
 }else if(i===1){
 plant(267,696,.72*a)
 for(let j=0;j<3;j++)drop(515+58*sin(j*2.7),504+j*103+10*sin(t*2+j),.62*pop(.9+j*.45))
 chip('АЛОЭ ВЕРА',360,862,2.4)
 }else if(i===2){
 slice(360,606,a*1.21,.04*f)
 if(t>1.3){path('M360 604L295 457H179',null,4);chip('ГЕЛЬ',177,437,1.3,T)}
 if(t>2.65){path('M532 606L596 807H509',null,4);chip('ЛАТЕКС',462,808,2.65,Y)}
 }else if(i===3){
 for(let j=0;j<7;j++){let x=117+j*81,y=624+56*sin(t*.9+j*1.4)
 if(j&&t>.4+j*.17)path('M'+(x-81)+' '+(624+56*sin(t*.9+(j-1)*1.4))+'L'+x+' '+y,null,10,T)
 oval(x,y,31*pop(.4+j*.17),31*pop(.4+j*.17),j%2?lime:gel,4)}
 for(let j=0;j<4;j++)drop(186+j*113,479+20*sin(t+j),.48*pop(2+j*.24))
 chip('ПОЛИСАХАРИДЫ',360,842,2.8)
 }else if(i===4){book(223,602,a);plant(502,686,b*.56);chip('АБУ ДАУД · 2305',360,856,2,T)
 }else if(i===5){
 place(360,616,a,0,()=>{oval(0,0,204,204,'#213455',6);path('M47 -143A151 151 0 1 0 132 66A155 155 0 0 1 47 -143',Y)
 for(let j=0;j<5;j++)sparkle(42+58*cos(j*2),-46+77*sin(j*2),.75)})
 chip('ПЕРИОД ТРАУРА',360,856,2.2)
 }else if(i===6){
 for(let j=0;j<4;j++)place(165+j*130,576+(j===2?102*e((t-2)/.4):0),pop(.45+j*.24),j%2?-.4:.4,()=>{box(0,0,157,83,41,j===2?red:I);box(0,0,119,45,22,B)})
 chip('СЛАБОЕ ПЕРЕДАНИЕ',360,845,2.2,red)
 }else if(i===7){
 blade(480,687,.78,.42,A);box(358,676,336*a,212,42,W,6);box(358,667,322*a,114,14,gel)
 box(358,576,356*a,64,16,T,6);txt('ALOE VERA',356,684,35,A)
 place(346+60*e(t-2),493-53*e(t-2),b,.1,()=>{box(0,0,347,74,15,A,6);box(0,-13,310,9,5,lime)})
 chip('УВЛАЖНЕНИЕ',360,866,2.25)
 }else if(i===8){
 txt('7',177,602,124*clamp(a+.01),T,900);txt('347',490,602,123*clamp(b+.01),T,900)
 chip('ИССЛЕДОВАНИЙ',181,666,.6,I,21);chip('УЧАСТНИКОВ',488,666,1.62,I,21)
 for(let j=0;j<7;j++)place(136+j*75,798,pop(2+.14*j),0,()=>{box(0,0,53,72,5,W,4);for(let m=-1;m<2;m++)box(0,15*m,31,5,2,T)})
 }else if(i===9){
 book(315,598,a*1.09)
 place(452,625,b,.08*f,()=>{path('M56 59L144 164',null,36,I);oval(0,0,97,97,W,13);txt('?',0,46,135,red,900)})
 chip('НЕДОСТАТОЧНО ДАННЫХ',360,866,2.4)
 }else if(i===10){slice(261,542,a*.86,-.24)
 place(499,644+10*f,b,0,()=>{path('M0 -128C-18 -65 -85 -6 -85 31A85 85 0 0 0 85 31Q85 -5 0 -128',Y,6);oval(-47,30,11,26,W)})
 warning(285,755,.92*pop(2));chip('ЛАТЕКС',488,847,2.4,red)
 }else if(i===11){
 place(360,603,a,0,()=>{path('M-226 0Q0 -234 226 0Q0 234 -226 0',W,8);oval(0,0,104,104,T,6);oval(0,0,54,54,I);oval(-26,-27,20,20,W)})
 drop(360,418+26*e(t),.67*pop(.7));place(360,586,b,0,()=>{oval(0,0,206,206,null,1);g.beginPath();g.arc(0,0,204,0,2*pi);g.lineWidth=19;g.strokeStyle=red;g.stroke();path('M-142 -142L142 142',null,21,red)})
 chip('НЕ КАПАТЬ В ГЛАЗА',360,866,2.1,red)
 }else if(i===12){
 plant(210,685,a*.57);place(502,602,b,0,()=>{path('M0 -145L129 -94V7Q127 113 0 171Q-127 113 -129 7V-94Z',T,6);box(0,0,146,52,8,W);box(0,0,52,146,8,W)})
 chip('ОБРАТИТЕСЬ К ВРАЧУ',360,855,2.1)
 }}
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#ffd565':W});if(word.lastIndexOf('*')>0)emph=false}
 let h=rows.length*41+48,y=1065
 box(360,y,649,h,29,I)
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(sec){
 i=scenes.findLastIndex(r=>sec>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=sec-start
 g.lineCap='round';g.lineJoin='round'
 let grad=g.createLinearGradient(0,0,0,1280);grad.addColorStop(0,'#dff8be');grad.addColorStop(1,'#a5db99');g.fillStyle=grad;g.fillRect(0,0,720,1280)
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
