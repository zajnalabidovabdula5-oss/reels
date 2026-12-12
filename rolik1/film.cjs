const {createCanvas,GlobalFonts}=require('@napi-rs/canvas')
GlobalFonts.registerFromPath('caveat.ttf','Sketch')
const c=createCanvas(720,1280),g=c.getContext('2d'),ink='#303d39',gold='#e49932',green='#537349',silver='#c0cfbf',red='#bf5837',pi=Math.PI,{sin,cos}=Math
let t,pen,seed
const clamp=x=>Math.min(1,Math.max(0,x)),rand=()=> (seed=seed*16807%2147483647)/2147483647-.5
function txt(s,x,y,size,color=ink){g.fillStyle=color;g.textAlign='center';g.font='bold '+size+'px Sketch';g.fillText(s,x,y)}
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
const subs=[[0,'Почему на ветру олива','вдруг становится серебряной?'],[3.66,'Рассмотрим один лист.'],[5.4,'Сверху он тёмно-зелёный','и гладкий.'],[8.79,'А если его перевернуть?'],[10.34,'Снизу он почти белый.'],[12.22,'Под микроскопом видны','крошечные волоски.'],[14.9,'Каждый похож на зонтик.'],[16.84,'Они плотно прилегают','друг к другу'],[19,'и рассеивают солнечный свет.'],[21.31,'Поэтому нижняя сторона','кажется серебристой.'],[24.96,'Ветер поворачивает','тысячи листьев.'],[27.6,'И вот уже вся роща мерцает.']]
function frame(f){
t=f/24;seed=321;pen=null;g.fillStyle='#fff5db';g.fillRect(0,0,720,1280);g.save()
let cam=[360,480,1,-.04]
for(let [s,...next] of [[2.98,360,1140,1.08,.04],[8,360,1340,1,-.04],[11.52,360,2030,1.03,.035],[20.7,360,1860,.79,-.025],[24.3,360,1290,.387,.02],[27.2,360,490,.96,-.025]]){
let k=clamp((t-s)/.92);cam=cam.map((v,i)=>v+(next[i]-v)*k*k*(3-2*k))}
g.translate(360,550);g.rotate(cam[3]+.009*sin(t));g.scale(cam[2],cam[2]);g.translate(-cam[0],-cam[1]);g.lineCap='round';g.lineJoin='round'
txt('Почему олива',360,126,82);txt('серебрится?',360,210,94,red)
line(0,.35,170,231,565,222,7,gold)
line(.2,.45,139,845,529,318,9,'#694d34')
;[[195,770,91,483],[228,724,583,710],[312,611,220,317],[352,557,636,470],[436,445,401,277],[480,382,623,274]].forEach(([x,y,u,v],i)=>leaf(.45+i*.36,.48,x,y,u,v,[green,silver,'#8fa449'][i%3],38))
for(let i=0;i<2;i++){let x=380+86*i,y=736+49*i;line(2.7,.18,330,627,x,y);oval(2.93+i*.16,.33,x,y,40,58,'#494159');oval(3.43,.04,x-13,y-22,7,13,'#eee4c6','#eee4c6')}
leaf(3.7,2.1,102,1190,599,950,green,91)
if(t>5.85)txt('сверху',210,990,60)
line(6.32,.56,318,1023,425,972,8,'#faf1bb')
leaf(8.82,1.64,122,1510,604,1286,silver,92)
if(t>10.23)txt('снизу',496,1530,65)
oval(11,.57,320,1422,64,64,null,red)
line(11.57,.58,262,1452,100,1800,2,red);line(11.57,.58,380,1452,614,1800,2,red)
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
if(t>21.5)txt('рассеянный свет',360,2390,65,red)
for(let j=0;j<3;j++)draw(25+j*.5,1,arr(70,k=>[35+620*k,430+90*j+47*sin(k*6+j)]),null,4,'#6497a8')
if(pen){g.save();g.translate(...pen);g.rotate(-.8);g.shadowColor='#44332266';g.shadowBlur=10;g.shadowOffsetX=10;g.beginPath();g.moveTo(0,0);g.lineTo(17,58);g.lineTo(17,650);g.lineTo(-17,650);g.lineTo(-17,58);g.closePath();let grad=g.createLinearGradient(-17,0,17,0);grad.addColorStop(0,'#aaa9a1');grad.addColorStop(.6,'white');grad.addColorStop(1,'#d7d2ca');g.fillStyle=grad;g.fill();g.restore()}
g.restore()
let [,a,b]=subs.filter(s=>t>=s[0]).pop()
g.fillStyle='#233932';g.beginPath();g.roundRect(35,1038,650,b?131:81,25);g.fill()
txt(a,360,1092,45,'white');if(b)txt(b,360,1142,45,'white')
return c.data()
}
(async()=>{for(let i=0;i<744;i++)if(!process.stdout.write(frame(i)))await new Promise(r=>process.stdout.once('drain',r))})()
