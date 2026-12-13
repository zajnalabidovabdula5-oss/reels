const {createCanvas,GlobalFonts}=require('@napi-rs/canvas')
GlobalFonts.registerFromPath('caveat.ttf','Sketch')
const c=createCanvas(720,1280),g=c.getContext('2d'),ink='#303d39',gold='#e49932',green='#537349',silver='#c0cfbf',red='#bf5837',pi=Math.PI,{sin,cos}=Math
let t,pen,seed
const clamp=x=>Math.min(1,Math.max(0,x)),rand=()=> (seed=seed*16807%2147483647)/2147483647-.5
function txt(s,x,y,size,color=ink){g.fillStyle=color;g.textAlign='center';g.font='bold '+size+'px Sketch';g.fillText(s,x,y,620)}
function draw(a,d,pts,col,w=4,line=ink){
let q=clamp((t-a)/d),n=pts.length-1
if(!q)return
let p=pts.map(([x,y])=>[x+rand()*1.7,y+rand()*1.7])
function path(k){g.beginPath();for(let i=0;i<=n*k;i++)g.lineTo(...p[i])}
if(col&&q>.61){g.save();let xs=p.map(v=>v[0]),l=Math.min(...xs),r=Math.max(...xs);g.beginPath();g.rect(l-10,-500,(r-l+30)*(q-.61)/.39,5000);g.clip();g.translate(7,6);path(1);g.fillStyle=col;g.fill();g.restore()}
let k=Math.min(1,q/(col?.61:1))
path(k);g.strokeStyle=line;g.lineWidth=w;g.stroke()
if(q<1)pen=p[Math.floor(n*k)]
}
const arr=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
function line(a,d,x,y,u,v,w=4,l=ink){draw(a,d,arr(30,k=>[x+(u-x)*k,y+(v-y)*k+sin(pi*k)*3]),null,w,l)}
function oval(a,d,x,y,w,h,col,l=ink){draw(a,d,arr(90,k=>[x+w*cos(2*pi*k),y+h*sin(2*pi*k)]),col,3,l)}
function leaf(a,d,x,y,u,v,col,b){
let m=Math.hypot(u-x,v-y),pt=(k,h)=>[x+(u-x)*k-(v-y)*h/m,y+(v-y)*k+(u-x)*h/m]
draw(a,d,arr(128,r=>{let k=1-Math.abs(2*r-1);return pt(k,b*Math.pow(sin(pi*k),.85)*(r<.5?1.12:-.88))}),col)
line(a+d*.77,d*.23,x,y,u,v,3)
for(let i=1;i<7;i++)for(let s of [-1,1])line(a+d+i*.035,.1,...pt(i/9,0),...pt(i/9+.135,s*b*.69*sin(pi*(i/9+.135))),1.7,'#303d3990')
}
const sync=require('./sync.json'),end=sync.at(-1)[0]+sync.at(-1)[1]+1.55,subs=require('fs').readFileSync('lines.txt','utf8').trim().split('\n')
const starts=[0,2,4,7,10,13,17,20,24,25,29],titles=['Листья оливы','Листья парами','Путь воды','Две стороны','Под микроскопом','Устьица','В жару','Фотосинтез','От листа к плоду','Смена листьев','Как узнать оливу?']
const blue='#317f9c',mint='#99b875'
function arrow(a,x,y,u,v,col){
 let r=Math.atan2(v-y,u-x)
 line(a,.54,x,y,u,v,6,col)
 for(let z of [-.54,.54])line(a+.54,.11,u,v,u-24*cos(r+z),v-24*sin(r+z),6,col)
}
function sun(x,y){
 oval(.1,.45,x,y,54,54,'#ffcb56',gold)
 for(let i=0;i<12;i++){let r=i*pi/6;line(.55+i*.04,.18,x+67*cos(r),y+67*sin(r),x+88*cos(r),y+88*sin(r),6,gold)}
}
function label(a,s,x,y,col=red,size=48){
 if(t>a){g.save();g.globalAlpha*=clamp((t-a)*4);txt(s,x,y,size,col);g.restore()}
}
function frame(f){
const now=f/24,i=Math.max(0,sync.findLastIndex(([a])=>now>=a-.18)),j=starts.findLastIndex(k=>i>=k)
let start=j?sync[starts[j]][0]-.18:0,finish=sync[starts[j+1]]?.[0]-.18||end
if(!Number.isFinite(finish))finish=end
let progress=(now-start)/(finish-start)
t=progress*10;seed=321;pen=null;g.fillStyle='#fff5db';g.fillRect(0,0,720,1280)
g.fillStyle='#b19a6330';for(let x=14;x<720;x+=32)for(let y=10;y<1280;y+=32)g.fillRect(x,y,2,2)
txt(String(j+1).padStart(2,'0')+' / 11',104,82,33,red)
g.save();g.translate(0,Math.max(0,1-t*2.7)**3*180);g.globalAlpha=clamp(t*4+.1)
txt(titles[j],360,197,75)
g.lineCap='round';g.lineJoin='round';line(0,.5,157,222,562,215,7,gold)
g.translate(360,618);g.rotate(.017*sin(t*.6));g.scale(.97+.006*t,.97+.006*t);g.translate(-360,-618)
if(j===0||j===10){
 line(.15,.55,171,889,516,337,10,'#78522b')
 for(let m=0;m<3;m++){
 let x=211+100*m,y=825-160*m
 for(let z of [-1,1])leaf(.55+m*.85+.36*z,.89,x,y,x+(z<0?-119:224-4*m),y+(z<0?-227:-33)+14*sin(t+z+m),z===1&&m!==1?silver:green,44)
 }
 label(4,j?'пары + серебро':'Без плодов узнаете?',360,947)
 if(!j)for(let m=0;m<3;m++)draw(5+m*.65,1.3,arr(67,k=>[55+605*k,485+m*112+40*sin(7*k+m)]),null,4,blue)
}else if(j===1){
 line(0,.56,211,897,211,358,9)
 for(let m=0;m<3;m++)for(let z of [-1,1])leaf(.5+m*.78,.8,211,825-m*162,211+z*146,693-m*162,m===1?silver:mint,33)
 label(3,'вид сбоку',211,958)
 oval(4,.48,524,610,137,137,null,gold)
 for(let z of [-1,1]){leaf(4.5,.85,524,610,524+z*124,610,green,28);leaf(6,1,524,610,524,610+z*124,silver,28)}
 label(7,'вид сверху',518,828);label(7.5,'90°',526,423,red,71)
}else if(j===2){
 line(.1,.46,160,905,213,813,10);leaf(.4,2,213,813,538,324,mint,101)
 label(2,'черешок',391,922);arrow(2.4,305,893,200,865,red)
 line(3.2,1.5,211,816,535,326,7,'#fff2ad')
 label(4,'жилка',205,440);arrow(4,215,458,353,577,red)
 if(t>5)for(let m=0;m<4;m++){let k=((t-5)*.33+m/4)%1;oval(-1,.1,177+354*k,877-545*k,9,10,'#82d0eb',blue)}
}else if(j===3){
 leaf(.3,1.5,98,540,601,344,green,87);label(1.7,'сверху',202,367)
 leaf(2.2,1.6,107,865,604,657,silver,88);label(3.7,'снизу',510,897)
 for(let m=0;m<3;m++)draw(5+m*.7,1.6,arr(65,k=>[67+580*k,519+83*m+43*sin(6*k+t)]),null,4,blue)
}else if(j===4){
 g.translate(0,-1400);t=12+t*1.08
oval(12.12,.7,360,2000,305,306,null,red)
draw(12.65,.76,[[105,2100],[615,2100],[579,2160],[515,2210],[199,2210],[133,2160],[105,2100]],'#9bae64')
for(let i of [2,1,3,0,4]){
let x=152+i*104,a=13.45+Math.abs(i-2)*1.24
line(a,.26,x,2100,x,2046,11)
draw(a+.26,.74,arr(64,k=>[x+55*cos(pi*2*k),2063+12*sin(pi*2*k)-26*Math.abs(sin(pi*2*k))]),silver,3)
}
if(t>14.3)txt('волоски',360,2259,51)
oval(17.92,.45,311,1828,43,43,'#ffc752',gold)
for(let i=0;i<10;i++){let r=i*pi/5;line(18.36,.2,311+54*cos(r),1828+54*sin(r),311+73*cos(r),1828+73*sin(r),5,gold)}
for(let i=0;i<3;i++){let x=250+i*108,u=x+(i-1)*83,v=1890+i*19,a=18.65+i*.37;line(a,.42,300,1894,x,2030,6,gold);line(a+.42,.36,x,2030,u,v,6,gold);for(let z of [-1,1])line(a+.78,.1,u,v,u+z*13+(x-u)*.19,v+22,5,gold)}
}else if(j===5||j===6){
 let w=j===5?44:44-41*clamp((t-1)/2)
 if(j===6)sun(173,390)
 oval(0,.8,360,598,231,173,'#e1e9b9',green)
 for(let z of [-1,1]){
 let x=360+z*(w+66)
 oval(.6,.9,x,598,66,138,mint)
 for(let m=-2;m<=2;m++)oval(1.6,.25,x+z*29*cos(m*.6),598+m*39,11,8,green,green)
 }
 label(2,j===5?'открыто':'почти закрыто',360,862)
 if(j===5){label(4,'углекислый газ',357,335,blue);arrow(4.5,344,360,344,622,blue);arrow(7,379,637,529,381,red);label(7.7,'пар',583,383)}
 else {label(4,'меньше потерь воды',360,940,blue);label(6.6,'меньше газа',500,359,red,43);arrow(7,438,376,380,452,red)}
}else if(j===7){
 sun(181,375);leaf(.5,1.5,124,774,594,482,mint,105)
 arrow(2,231,436,296,530,gold);label(2.5,'углекислый газ',500,342,blue,42);arrow(3,516,369,470,500,blue)
 label(3.6,'вода',133,912,blue);arrow(4,145,866,188,763,blue)
 label(5,'сахара',358,883);arrow(5.3,330,723,356,823,red)
 label(6.9,'кислород',553,784,green,44);arrow(6.5,468,641,546,723,green)
}else if(j===8){
 leaf(.1,1.8,305,615,114,301,green,72)
 line(1.2,1,305,615,486,720,9)
 oval(2,1.3,494,771,91,126,'#6e5779')
 oval(3,.5,461,724,15,28,'#fff6d8')
 label(3,'сахара',481,454);arrow(3.5,423,476,284,560,red)
 if(t>4)for(let m=0;m<5;m++){let k=(t*.35+m*.2)%1;oval(-1,.1,153+k*322,k<.48?362+527*k:615+(k-.48)*197,9,9,'#ffdb68',gold)}
}else if(j===9){
 line(.1,.6,354,878,354,482,10)
 for(let z of [-1,1])leaf(.7,1,354,743,354+z*254,575,z<0?'#d7ad50':green,52)
 label(2,'2–3 года',360,351,red,76)
 if(t>4){g.fillStyle='#fff5db';g.fillRect(56,457,290,319);let k=clamp((t-4)/5);leaf(-1,.1,344-45*k,743+208*k,95+25*k,575+331*k,'#d7ad50',52)}
 for(let z of [-1,1])leaf(4.5,2,354,531,354+z*160,381,mint,33)
}else{}
if(pen){g.save();g.translate(...pen);g.rotate(-.8);g.shadowColor='#44332266';g.shadowBlur=10;g.shadowOffsetX=10;g.beginPath();g.moveTo(0,0);g.lineTo(17,58);g.lineTo(17,650);g.lineTo(-17,650);g.lineTo(-17,58);g.closePath();let grad=g.createLinearGradient(-17,0,17,0);grad.addColorStop(0,'#aaa9a1');grad.addColorStop(.6,'white');grad.addColorStop(1,'#d7d2ca');g.fillStyle=grad;g.fill();g.restore()}
g.restore()
txt('@znlbdvabdullah',541,82,35,ink)
let a=subs[i].split('|')
g.fillStyle='#233932';g.beginPath();g.roundRect(35,986,650,185,26);g.fill()
a.forEach((s,k)=>txt(s,360,1093+52*(k-(a.length-1)/2),46,i===31?'#ffda88':'white'))
g.fillStyle=gold;g.fillRect(56,1201,608*now/end,5)
return c.data()}
;(async()=>{for(let f=0;f<end*24;f++)if(!process.stdout.write(frame(f)))await new Promise(r=>process.stdout.once('drain',r))})()
