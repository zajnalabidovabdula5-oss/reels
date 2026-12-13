const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),sync=require('./sync.json')
GlobalFonts.registerFromPath('caveat.ttf','Journal')
const canvas=()=>createCanvas(720,1280),C=canvas(),g=C.getContext('2d'),paper=canvas(),p=paper.getContext('2d')
let seed=18,R=()=> (seed=seed*16807%2147483647)/2147483647,J=()=>R()-.5
const {sin,cos,PI}=Math,cl=x=>Math.max(0,Math.min(x,1)),pick=a=>a[Math.floor(R()*a.length)]
p.fillStyle='#fff7e5';p.fillRect(0,0,720,1280)
for(let i=0;i<60000;i++){p.fillStyle=i%2?'#8457290b':'#ffffff55';p.fillRect(R()*720,R()*1280,1+R()*7,1+R()*2)}
const green=['#204b40','#748237','#879d65','#405e34','#365e54','#a3ac55'],earth=['#663e29','#ae733f','#744b36','#4c3830']
let scenes=[],s
function scene(at,title){let c=canvas();s={at,title,c,b:c.getContext('2d'),list:[],n:0};scenes.push(s)}
function brush(a,x,y,u,v,w,color,opacity=.65,bend=0,d=.25,profile=.8){
let L=Math.hypot(u-x,v-y)||1,X=(y-v)/L,Y=(u-x)/L
let N=Math.max(5,Math.min(45,Math.ceil(L/5))),points=[]
for(let i=0;i<=N;i++){let k=i/N,h=Math.pow(Math.max(0,sin(PI*k)),profile)*w*.5*(1+J()*.16),b=bend*sin(k*PI)+J()*Math.min(3,w*.09)
points.push([x+(u-x)*k+X*b,y+(v-y)*k+Y*b,h])}
let parts=Math.min(12,Math.ceil(L/29),N)
for(let j=0;j<parts;j++){
let q=points.slice(Math.floor(N*j/parts),Math.floor(N*(j+1)/parts)+1)
s.list.push([a+d*j/parts,b=>{
b.fillStyle=color
for(let h=0;h<3;h++){
b.globalAlpha=opacity*[.59,.43,.34][h];b.beginPath()
for(let side of [1,-1])for(let i=0;i<q.length;i++){let [xx,yy,r]=q[side==1?i:q.length-i-1],z=side*r*(1+J()*.15);b.lineTo(xx+X*z,yy+Y*z)}
b.fill()}
if(w>8){for(let j=0;j<6;j++){let off=J()*2.2;b.strokeStyle=j%3?color:'#fff8df';b.globalAlpha=.16;b.lineWidth=.5+R()*1.3;b.beginPath();for(let [xx,yy,r] of q)b.lineTo(xx+X*r*off,yy+Y*r*off);b.stroke()}}
}])}}
function wash(a,x,y,w,h,c,o=.42){brush(a,x-w,y,x+w,y,h*2,c,o,J()*h*.16,.23,.49)}
function leaf(a,x,y,A,L,c,w=L*.21){
let u=x+L*cos(A),v=y+L*sin(A),k=J()*L*.16
brush(a,x,y,u,v,w,c,.82,k)
brush(a+.18,x,y,u,v,Math.max(1,w*.047),'#fcf3cb',.72,k)
}
function ground(a){
for(let i=0;i<50;i++)brush(a+R()*.38,55+R()*150,835+J()*85,530+R()*140,850+J()*74,5+R()*46,pick(['#c79950','#957745','#7c8646']),.12,J()*52)
for(let i=0;i<110;i++){let x=100+R()*530;brush(a+.44+R()*.6,x,860+J()*64,x+J()*41,832-R()*37,1+R()*6,pick(green),.47)}}
function sap(a,x,y,L){
brush(a,x,y,x+L*.12,y-L,10,'#56672a',.9,-12,.75,.19)
for(let j=1;j<=4;j++)for(let m of [-1,1])leaf(a+j*.32,x+L*.03*j-12*sin(PI*j/4),y-L*j/4,-PI/2+m*(1.55-j*.22),L*(.53-j*.046),pick(green))}
function tree(a,dead=false){
ground(a)
for(let i=0;i<28;i++){
let x=365+J()*97
brush(a+R()*.45,x+J()*180,864,x,781,6+R()*21,pick(earth),.56,J()*24,.26)
brush(a+R()*.49,x,835,x-30+J()*64,553+J()*71,6+R()*41,pick(earth),.55,20+J()*65,.66,.23)}
for(let j=0;j<14;j++){
let A=3.38+j*.205,x=356+cos(A)*(175+R()*70),y=601+sin(A)*(179+R()*96)
brush(a+.44+j*.03,347,658,x,y,14+R()*23,pick(earth),.81,J()*84,.49,.35)
for(let l=0;l<5;l++){
let u=x+J()*146,v=y-R()*91
brush(a+.83+j*.03,x,y,u,v,4+R()*7,pick(earth),.84,J()*28)
if(dead)continue
let t=a+1+j*.052+R()*.28
wash(t,u,v,42+R()*29,20+R()*31,pick(green),.28)
for(let i=0;i<33;i++)leaf(t+.22+R()*.59,u+J()*100,v+J()*77,-R()*3.2,9+R()*32,pick(green),4+R()*11)
}}
}
function twig(a){
brush(a,118,921,535,303,14,'#795433',.94,-42,.7,.25)
for(let j=0;j<4;j++){
let k=.21+j*.2,x=118+417*k-35*sin(k*PI),y=921-618*k-24*sin(k*PI)
for(let m of [-1,1])leaf(a+.28+j*.21,x,y,-.98+m*(j===3?.56:1.04),j===3?179:236+R()*44,pick(green),50+R()*18)
}}
scene(0,'Оливковое дерево')
tree(-1.06)
scene(sync[4][0]-.35,'Первый росток')
ground(-.4);sap(.02,335,850,396)
scene(sync[7][0]-.35,'Вечнозелёная олива')
twig(-.26)
for(let j=0;j<4;j++)leaf(3.1+j*.76,216+j*69,722-j*107,j%2?-1.98:.04,205,'#90aaa0',49)
for(let j=0;j<4;j++)brush(3.6+j*.4,66,585+j*41,646,454+j*49,4,'#7595a2',.35,-50,.85)
scene(sync[11][0]-.35,'Цветение')
twig(-.68)
for(let i=0;i<16;i++){
let x=374+J()*225,y=480+R()*308,t=.24+i*.22
brush(t,292,673,x,y,4,'#7d8736',.81)
wash(t+.1,x,y,40,33,'#697639',.36)
for(let j=0;j<4;j++){let A=j*PI/2+i;brush(t+.23,x,y,x+34*cos(A),y+34*sin(A),29,'#fffef1',1.8,2,.19,.38)}
wash(t+.49,x,y,8,7,'#e39716',1.2)}
scene(sync[14][0]-.35,'Созревание')
twig(-.65)
function fruit(t,x,y,dark){
brush(t,x-14,y-63,x+9,y+65,95,dark?'#30223e':'#8c9b29',1.25,2,.54,.49)
brush(t+.22,x+16,y-55,x+8,y+62,44,dark?'#19162d':'#435c22',.78,-20,.4,.46)
brush(t+.42,x-19,y-46,x-32,y+9,20,dark?'#b9a2c2':'#f6df81',.8,7)
wash(t+.58,x-23,y-27,6,9,'#fffae5',.8)}
;[[455,618],[361,726],[480,811]].forEach(([x,y],j)=>{
brush(.2+j*.4,355,510,x,y,6,'#64542e',.9,22)
fruit(.46+j*.63,x,y,false);fruit(5.2+j*.4,x,y,true)})
scene(sync[23][0]-.35,'Новая жизнь')
tree(-1.25,true);sap(3.45,423,859,259)
for(let j=0;j<80;j++){let x=407+R()*105,y=707+J()*129;leaf(5.75+R()*1.34,x,y,-R()*PI,34+R()*52,pick(green))}
scene(sync[25][0]-.35,'Олива')
tree(-.86)
scene(sync[2][0]-.35,'Годичные кольца')
wash(0,360,608,241,247,'#a56732',.88)
wash(.23,360,608,224,225,'#f3d396',1.5)
for(let k=0;k<12;k++)for(let j=0;j<68;j++){
 let point=a=>{let r=72+12*k+7*sin(3*a+k*.28)+5*cos(7*a);return [360+r*cos(a),608+r*sin(a)]}
 brush(.32+k*.16+j*.016,...point(j*PI/34),...point((j+1)*PI/34),3+R()*3,'#894527',.52)
}
for(let j=0;j<26;j++)wash(2.6+j*.05,360+J()*75,608+J()*98,49,62,pick(['#482b21','#694027']),.5)
scene(sync[17][0]-.35,'Внутри оливки')
leaf(.1,346,430,-.52,248,'#486545',71)
for(let [a,w,h,c] of [[0,186,258,'#405728'],[.4,166,235,'#c7c75a'],[1,141,209,'#f6df82'],[2,78,149,'#764824'],[2.4,59,132,'#bf853a']])wash(a,352,620,w,h,c,1.8)
for(let j=0;j<42;j++){let a=j*.8;wash(3+j*.055,352+116*cos(a),620+182*sin(a),6,9,'#b79d26',.8)}
scene(sync[19][0]-.35,'Оливковая паста')
wash(0,365,833,238,29,'#896849',.32)
for(let i=0;i<32;i++)brush(.1+i*.019,136+i*3,582+i*7,584-i*3,582+i*7,24,'#647f83',.42,68,1)
wash(.64,360,578,244,72,'#e1cf9b',1.6)
for(let i=0;i<330;i++){let a=R()*PI*2,r=Math.sqrt(R());wash(1+R()*2,360+207*r*cos(a),573+54*r*sin(a),8+R()*12,8,pick(green),.84)}
brush(3,389,573,527,318,44,'#985726',1.4,0,.7,.25)
for(let j=0;j<34;j++)wash(4+j*.055,360+J()*325,567+J()*65,8,6,'#ffd445',1)
scene(sync[21][0]-.35,'Капли масла')
for(let i=0;i<26;i++){let a=i*2.4,r=172+R()*88;wash(i*.075,360+r*cos(a),620+r*sin(a),10+R()*12,15,'#d7a11c',1)}
for(let i=0;i<60;i++)wash(1.5+i*.036,360,451+i*4.6,5+i*1.98,15,'#eeb127',.65)
wash(3.55,360,741,120,115,'#dd9514',1.35)
brush(4,295,678,306,790,21,'#fff6bc',1.6,34)
wash(4.4,328,814,13,9,'#fff6bc',1)
scenes.sort((a,b)=>a.at-b.at)
for(let o of scenes)o.list.sort((a,b)=>a[0]-b[0])
const subs=require('fs').readFileSync('lines.txt','utf8').trim().split('\n')
function txt(str,y,size,col){g.font='bold '+size+'px Journal';g.fillStyle=col;g.textAlign='center';g.fillText(str,360,y,635)}
const duration=sync.at(-1)[0]+sync.at(-1)[1]+1.55
function frame(f){
const now=f/24
let t=now
g.drawImage(paper,0,0)
for(let [i,o] of scenes.entries()){
let d=t-o.at;if(d<0||t>(scenes[i+1]?.at??duration)+.55)continue
while(o.n<o.list.length&&o.list[o.n][0]<=d)o.list[o.n++][1](o.b)
g.save();g.globalAlpha=(i?cl(d*2):1)*cl(((scenes[i+1]?.at??duration)+.5-t)*2)
g.save();g.translate(360,653);g.scale(.89+d*.011,.89+d*.011);g.rotate(.017*sin(d*.71));g.drawImage(o.c,-360,-620);g.restore()
txt(o.title,163,68,'#304d3f');txt('Olea europaea',212,36,'#aa6531');g.restore()}
t=now;let i=Math.max(0,sync.findLastIndex(([a])=>t>=a-.2))
g.globalAlpha=cl((t-sync[i][0]+.2)*5)*cl(((sync[i+1]?.[0]??duration+.6)-t-.2)*4)
if(i===26){
 txt('Подпишись,',996,66,'#304d3f')
 txt('тут интересно',1060,61,'#a4592a')
}else subs[i].split('|').forEach((v,j)=>txt(v,1010+j*52,46,'#293d34'));g.globalAlpha=1
g.textAlign='right';g.font='bold 34px Journal';g.fillStyle='#455a42'
g.fillText('@znlbdvabdullah',674,73)
return C.data()}
;(async()=>{for(let f=0;f<Math.ceil(duration*24);f++)if(!process.stdout.write(frame(f)))await new Promise(r=>process.stdout.once('drain',r))})()
