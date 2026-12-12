const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas'),sync=require('./sync.json'),counts=require('/tmp/count.json')
const C=createCanvas(720,1280),g=C.getContext('2d'),{sin,cos,PI}=Math
let t,labels
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
function grad(o,...colors){colors.forEach((v,i)=>o.addColorStop(i/(colors.length-1),v));return o}
const V=(a,b,...s)=>grad(g.createLinearGradient(0,a,0,b),...s),H=(a,b,...s)=>grad(g.createLinearGradient(a,0,b,0),...s)
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function shape(p,c,l,w=1){let path=new Path2D(p);if(c){g.fillStyle=c;g.fill(path)}if(l){g.strokeStyle=l;g.lineWidth=w;g.stroke(path)}}
function oval(x,y,r,b,c){g.beginPath();g.ellipse(x,y,r,b,0,0,2*PI);g.fillStyle=c;g.fill()}
function glow(x,y,r,c){oval(x,y,r,r,grad(g.createRadialGradient(x,y,0,x,y,r),c,c.slice(0,7)+'00'))}
function line(x,y,u,v,col,w=2){shape('M'+x+' '+y+' L'+u+' '+v,null,col,w)}
function arch(x,y,w,h){return 'M'+x+' '+(y+h)+'V'+(y+w*.48)+'Q'+x+' '+(y+w*.21)+' '+(x+w/2)+' '+y+'Q'+(x+w)+' '+(y+w*.21)+' '+(x+w)+' '+(y+w*.48)+'V'+(y+h)+'Z'}
function room(){
let dawn=ease((t-4)/24)
rect(-900,-1000,2500,2400,V(260,990,'#170f0d','#312119','#4b3428'))
shape(arch(29,674,155,281),null,'#b6846033',3)
let a=arch(332,545,342,350)
shape(a,'#1c130f','#ad8061',5)
g.save();g.clip(new Path2D(a))
rect(328,535,355,380,V(565,877,'#332831','#966959','#ffd195'))
g.globalAlpha=dawn;rect(328,535,355,380,V(550,860,'#936150','#ffc78b','#ffddaa'));g.globalAlpha=1
let sy=804-dawn*113;glow(542,sy,97,'#ffe5abbd');oval(542,sy,14+5*dawn,14+5*dawn,'#ffe3b4')
for(let j=0;j<3;j++){
let p='M315 920';for(let x=315;x<710;x+=9)p+='L'+x+' '+(784+j*38+sin(x*.029+j*2)*15+cos(x*.008)*15+sin(x*.129)*2)
shape(p+'V930Z',['#97634f','#694637','#47302a'][j])}
for(let j=0;j<14;j++){let x=327+j*28,y=849+17*sin(j*2.35);rect(x,y,31,78,'#392622');if(j%2)rect(x+8,y+7,4,7,'#e3a464')}
oval(435,835,27,24,'#392622');line(435,806,435,815,'#392622');rect(466,792,11,79,'#392622');rect(463,806,17,5,'#392622');shape('M465 792L471 766L478 792Z','#392622')
for(let x of [502,503])rect(x,546,4,360,'#38241fc0')
rect(330,724,345,5,'#38241fd0')
g.restore()
shape(a,null,'#201613',9);shape(a,null,'#b488684f',2)
rect(316,893,374,11,V(893,904,'#ac8163','#4f362a'))
glow(542,sy,333,'#ffb37138')
for(let j=0;j<9;j++){let x=613+sin(j*3)*29,y=866-7*j;line(613,882,x,y,'#433329',2);g.save();g.translate(x,y);g.rotate(sin(j*2));oval(0,0,6,14,'#63513a');g.restore()}
shape('M592 866H635L628 893H600Z','#986b50')
rect(-900,966,2400,600,V(966,1160,'#4c352a','#221715','#140e0b'))
line(-800,965,1500,965,'#b4896655')
for(let j=0;j<6;j++)line(340,960,340+(j-2.5)*850,1400,'#100d0b38')
shape('M135 962H340L405 1014H72Z','#532d25','#d6af87',3)
shape('M148 967H330L378 1006H99Z',null,'#d7a773',2)
for(let j=0;j<40;j++){let x=73+8.5*j;line(x,1016,x-3,1024+sin(j)*2,'#d6b493',2)}
for(let j=0;j<14;j++)oval(122+18*j,1000,4,2,'#e4b578')
oval(246,991,83,9,'#2614129a')
for(let x of [60,131])rect(x,875,7,92,'#301e18')
rect(45,866,109,10,'#794f37');oval(99,858,24,8,'#180f0c')
glow(99,842,83+sin(t*5)*4,'#ff822355');oval(99,844,4,9+sin(t*8),'#ffbd68')
}
function man(){
g.save();g.translate(240,990);g.scale(1,1+.006*sin(t*2))
let cloth=H(-47,39,'#876451','#d5a984','#ebcba4','#ffdfb1')
shape('M-18 -267 Q-31 -213 -23 -149 L-44 -9 Q-22 6 36 -5 L21 -151 Q33 -204 9 -266Z',cloth,'#ffddac',1.6)
shape('M-14 -173Q-6 -85 -21 -7L-10 -7Z M9 -133L17 -6L11 -6Z','#80584144')
for(let j=0;j<2;j++){g.save();g.translate(-6+j*15,-222+j*9);g.rotate(-.05*sin(t*1.6)-.25*ease(t/5)+.28*ease((t-21)/8)+j*.16)
shape('M-8 -3 Q-2 17 20 34 Q39 38 88 -6 Q94 -15 83 -18 L29 6 L13 -14Z',j?H(-6,88,'#d6ae88','#ffe2b7'):'#ac8463','#f5d0a4',1)
oval(88,-12,12,8,'#ffe3bb');g.restore()}
let y=-294+4*sin(.68*t)
oval(0,y,35,36,grad(g.createRadialGradient(15,y-15,2,2,y,38),'#fff1d3','#e6bf9e','#9e7059'))
oval(0,y-3,35,34,V(y-36,y-14,'#fff7dd88','#ffebca00'))
shape('M-34 '+(y-8)+'q30 -14 68 -1',null,'#fff4d298',2)
glow(16,-204,110,'#ffb956'+Math.round(34+40*(1+sin(t*1.8))).toString(16).padStart(2,'0'))
g.restore()}
function render(f){
t=f/24
let p=ease((t-5)/10),q=ease((t-15)/11),r=ease((t-28)/6),z=1+.56*p+.27*q-.77*r
g.save();g.translate(360,806);g.scale(z,z);g.translate(-360+18*p-44*q+25*r,-803+23*p-16*q)
room();man()
for(let i=0;i<66;i++){let x=120+(i*137%590)+8*sin(t*.4+i),y=590+(i*59%375)-t*1.6;oval(x,y,1,1,'#ffdfa650')}
g.restore()
rect(0,0,720,620,V(0,620,'#100b09','#18100dfc','#1d130fe5','#20150f00'))
rect(0,1000,720,280,V(1000,1280,'#140c0900','#100b09ec'))
let i=sync.findLastIndex(([s])=>t>=s-.27);i=Math.max(0,i)
let [s,d]=sync[i],n=counts[i],k=Math.min(n-1,Math.floor(clamp((t-s)/d)*n))
let alpha=i?ease((t-s+.27)/.23):1
if(i<8)alpha*=ease((sync[i+1][0]-.27-t)/.21)
g.globalAlpha=alpha;g.drawImage(labels[i][k],0,224+9*(1-alpha));g.globalAlpha=1
if(t>33.45)rect(0,0,720,1280,'rgba(14,9,7,'+ease((t-33.45)/.9)+')')
return C.data()
}
;(async()=>{labels=await Promise.all(counts.map((n,i)=>Promise.all(Array.from({length:n},(_,k)=>loadImage('/tmp/z'+i+'-'+k+'.png')))))
for(let i=0;i<825;i++)if(!process.stdout.write(render(i)))await new Promise(r=>process.stdout.once('drain',r))})()
