const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(let f of [600,800,900])GlobalFonts.registerFromPath(f+'.ttf','M'+f)
const c=createCanvas(720,1280),g=c.getContext('2d'),I='#34283f',A='#694d7a',D='#275048',G='#547128',T='#17655a',W='#fffaf2',Y='#dfc795',O='#b68b58',B='#bce4ab',pi=Math.PI,{cos,sin}=Math
let total=0,t,i
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{let [d,tag,h,h2,sub]=l.split('|'),start=total;total+=+d;return {d:+d,tag,h,h2,sub,start}})
const clamp=x=>Math.min(1,Math.max(0,x)),e=x=>clamp(x)**2*(3-2*clamp(x)),pop=a=>{let x=clamp((t-a)/.85)-1;return Math.max(0,1+1.08*x**3+.08*x*x)}
function place(x,y,s,r,fn){if(s<=0)return;g.save();g.translate(x,y);g.scale(s,s);g.rotate(r);fn();g.restore()}
function paint(p,f,w=0,l=I){if(f){g.fillStyle=f;g.fill(p)}if(w){g.lineWidth=w;g.strokeStyle=l;g.stroke(p)}}
function box(x,y,w,h,r,col,b=0){let p=new Path2D();p.roundRect(x-w/2,y-h/2,w,h,r);paint(p,col,b)}
function oval(x,y,w,h,col,b=0){let p=new Path2D();p.ellipse(x,y,w,h,0,0,2*pi);paint(p,col,b)}
function path(d,f,w,l){paint(new Path2D(d),f,w,l)}
function txt(s,x,y,size,color=I,b=800,max=640){g.font=size+'px M'+b;g.fillStyle=color;g.textAlign='center';g.fillText(s,x,y,max)}
function chip(s,x,y,a=1,col=I,size=25){place(x,y,pop(a),0,()=>{g.font=size+'px M800';let w=Math.min(626,g.measureText(s).width+44);box(0,0,w,size+28,28,col);txt(s,0,size*.35,size,col===Y?I:W,800,w-25)})}
function sparkle(x,y,s){place(x,y,s*(1+.25*sin(t*4+x)),0,()=>path('M0 -22Q3 -3 19 0Q3 3 0 22Q-3 3 -19 0Q-3 -3 0 -22',O))}
GlobalFonts.registerFromPath('/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf','Arabic')
const sage='#849c76',pine='#506d55',violet='#76538e',milk='#f7efd5',plum='#4f3768'
function leaf(x,y,s,r){place(x,y,s,r,()=>{
 path('M0 0Q-68 -43 -47 -118Q-37 -166 0 -190Q94 -95 0 0',sage,4)
 path('M0 0Q-10 -98 0 -177M-3 -51L-37 -82M-3 -91L32 -126M-3 -110L-31 -139',null,4,pine)
})}
function seeds(){for(let z of [-1,1])for(let n=0;n<10;n++){
 let u=n*.51;place(z*(43+23*cos(u)),77+40*sin(u),1,u,()=>oval(0,0,4.4,8,'#ceaf76'))}}
function egg(x,y,s,r=0,mode=0){place(x,y,s,r,()=>{
 let p=new Path2D('M-3 -167C-86 -166 -49 -53 -109 27C-191 165 -43 231 62 158C158 89 104 -109 62 -147Q37 -175 -3 -167Z')
 paint(p,mode===2?'#f8f2de':violet,6)
 g.save();g.clip(p)
 if(mode===1){place(0,0,.92,0,()=>paint(p,milk));seeds()
 path('M-6 -86Q-4 -14 -51 22M21 -104Q59 -39 45 16',null,10,'#e1deac')}
 else{
 path('M-161 133 Q60 187 42 -195L235 -204V223H-162Z',mode===2?'#ded4ba':plum)
 if(mode===3)for(let j=0;j<5;j++)place(j*41-70,0,1,0,()=>path('M0 -163Q73 15 -35 201Q104 56 0 -163','#dac0df'))
 path('M-25 -88Q-24 -20 -84 60',null,21,'#ffffff51');oval(-87,85,9,15,'#ffffff68')
 }
 g.restore()
 path('M-61 -90Q-70 -165 0 -177Q7 -197 -9 -221L13 -232Q37 -208 33 -179Q99 -165 94 -89L54 -125L40 -79L12 -126L-26 -97L-16 -138Z',sage,5)
 path('M12 -177L-14 -147M21 -174L38 -117M33 -174L70 -140',null,4,pine)
})}
function slice(x,y,s,r=0){place(x,y,s,r,()=>{
 oval(0,14,115,89,plum,5);oval(0,0,115,89,violet,5);oval(0,0,103,79,milk)
 place(0,-56,.73,0,seeds)
})}
function flower(x,y,s){place(x,y,s,.1*sin(t),()=>{
 for(let z=0;z<5;z++)place(0,0,1,z*1.257,()=>path('M0 0 Q-50 -40 0 -100Q50 -40 0 0','#b79ac9',4))
 oval(0,0,27,27,Y,4)
})}
function drop(x,y,s,col){place(x,y,s,0,()=>{
 path('M0 -80C-19 -34 -63 -9 -63 26A63 63 0 0 0 63 26C63 -9 19 -34 0 -80Z',col,5);oval(-28,19,10,20,W)
})}
function book(x,y,s){place(x,y,s,0,()=>{
 box(0,0,395,267,20,pine,6)
 for(let z of [-1,1]){g.save();g.scale(z,1);path('M0 -114Q76 -151 182 -124V116Q77 96 0 127Z',W,5)
 for(let j=0;j<6;j++)box(94,-77+30*j,126,6,3,'#b4a0b8')
 g.restore()}
 path('M-60 -117V26L-87 -4L-113 26V-121Z',violet,4)
})}
function art(){
 let f=sin(t*1.4),a=pop(.05),b=pop(.95),k=e((t-1.6)/1.9)
 oval(360,593,247,233,'#fffaf184')
 oval(355,792,204,17,'#4838511a')
 if(i===0||i===12){
 leaf(248,741,.94,-.98);leaf(493,723,.81,.88)
 egg(375-83*k,598,1.08-.14*k,.42+.03*f)
 if(i===0)egg(455+31*k,630,.87*k,.38+.03*f,1)
 else{slice(471,733,b*.96,.14);flower(188,517,.71*b)}
 sparkle(537,443,1);sparkle(168,637,.83)
 }else if(i===1){
 egg(305,608,a,.28)
 place(474,532,b,0,()=>{
 path('M76 84L178 203',null,30,I);oval(0,0,122,122,milk,7)
 path('M-117 32Q-128 -48 -63 -101Q70 -165 120 0Q-1 -77 -117 32',violet)
 for(let j=0;j<8;j++)oval(j*25-87,-55-29*sin(j*.44)+5*f,10,10,plum)
 oval(0,0,122,122,null,7)})
 chip('АНТОЦИАНЫ',360,822,1.8)
 }else if(i===2){
 for(let j=0;j<3;j++)egg(181+j*175,601+35*cos(j*pi),.71*pop(.12+j*.6),.21+.03*f,[0,2,3][j])
 chip('РАЗНЫЕ СОРТА',360,822,2)
 }else if(i===3){
 egg(229,605,.8*a,.25,1)
 place(493,629,b,0,()=>{oval(0,0,121,105,'#cf7969',6);oval(-55,-26,14,26,'#edac8d');for(let j=0;j<5;j++)place(0,-80,1,j*pi*.4,()=>path('M0 4Q-31 -16 0 -62Q20 -25 0 4',sage,3))})
 chip('ПАСЛЁНОВЫЕ',360,832,2)
 }else if(i===4){
 drop(360,508,a*1.57,'#a1c9cd');txt('92 г',360,556,51,I,900)
 chip('ВОДА',360,683,.85);chip('3 г клетчатки   •   25 ккал',360,796,1.72,Y,29)
 }else if(i===5){
 place(334,561,a,0,()=>{
 for(let [c,w] of [[I,75],[sage,62]])path('M-140 121V-79Q-140 -134 -92 -134H94Q148 -134 148 -80V70Q148 133 80 133H28V184',null,w,c)
 for(let [c,w] of [[I,51],['#d7ad9e',40]])path('M-71 -68H57Q105 -68 61 -12H-55Q-106 46 -54 46H55Q94 46 58 79H-62',null,w,c)})
 place(493,664,b,0,()=>{oval(0,0,103,103,W,6)
 for(let j=0;j<5;j++)place(55*cos(j*1.25),53*sin(j*1.25)+5*f,1,j+t*.25,()=>box(0,0,56,25,11,j%2?sage:violet,3))})
 chip('ПИЩЕВЫЕ ВОЛОКНА',360,826,2)
 }else if(i===6){
 place(327,662,a,0,()=>{path('M118 0L295 -97',null,42,I);oval(0,10,179,93,I);oval(0,-12,177,89,'#72687a',6);slice(0,-32,.85,.11)})
 for(let j=0;j<3;j++){let v=(t*.46+j/3)%1;drop(277+j*56,405+187*v,.36*sin(pi*v),Y)}
 }else if(i===7){
 box(360,654,491*a,256,28,I);box(360,654,465*a,227,22,'#ac9baa')
 for(let j=0;j<6;j++)slice(212+147*(j%3),586+107*Math.floor(j/3),.55*pop(.05+j*.19))
 place(375+74*f,518,b,.48,()=>{box(0,-74,36,175,18,'#b98663',5);box(0,40,90,83,9,Y,5);box(0,5,96,44,6,pine,4);for(let z=-2;z<=2;z++)box(z*14,58,4,36,2,I)})
 chip('ЗАПЕКАНИЕ',360,851,1.65)
 }else if(i===8){
 egg(227,603,.78*a,.26)
 place(464,583,b,0,()=>{path('M-93 -134H93L73 141H-73Z',W,6);path('M-81 -80H81L64 130H-64Z','#c79369');oval(78,-85,63,63,'#e8a451',6);oval(78,-85,55,55,null,5);for(let j=0;j<8;j++)place(78,-85,1,j*pi/4,()=>box(0,24,4,54,1,W))})
 chip('ИССЛЕДОВАНИЕ · 2004',360,809,1.9)
 }else if(i===9){
 oval(360,598,233*a,176*a,W,6);oval(360,598,197*a,143*a,'#e4dabe',4)
 for(let j=0;j<4;j++)leaf(341,648,.8*pop(.3+j*.24),j*.61-.92)
 for(let j=0;j<3;j++)slice(243+113*j,617+30*sin(j),.65*pop(.75+j*.35),j*.2-.2)
 chip('ЧАСТЬ РАЦИОНА',360,841,1.45)
 }else if(i===10||i===11){
 book(334,604,a)
 place(474,604,b,0,()=>{
 path('M77 83L164 177',null,31,I);oval(0,0,114,114,W,7)
 if(i===10)txt('?',0,49,149,A,900)
 else{path('M-39 -39L39 39M-39 39L39 -39',null,24,'#a65659')}
 })
 chip(i===10?'ПРОВЕРИМ ИСТОЧНИК':'«АЛЬ-МАНАР АЛЬ-МУНИФ»',360,824,1.8)
 }}
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#efdbad':W});if(word.lastIndexOf('*')>0)emph=false}
 let h=rows.length*41+48,y=1023
 box(360,y,649,h,29,I)
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(sec){
 i=scenes.findLastIndex(r=>sec>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=sec-start
 g.lineCap='round';g.lineJoin='round'
 let grad=g.createLinearGradient(0,0,0,1280);grad.addColorStop(0,'#f5eff5');grad.addColorStop(1,'#c5b4cf');g.fillStyle=grad;g.fillRect(0,0,720,1280)
 let hero=i===0||i===12
 if(hero){for(let j=0;j<20;j++){let r=j*pi/10+t*.023;let p=new Path2D();p.moveTo(360,618);p.arc(360,618,1100,r,r+.15);p.closePath();paint(p,'#fff9ee32')}}
 g.save();g.globalAlpha=(i?e(t/.35):1)*(i===12?1:e((d-t)/.33))
 if(!hero)chip(tag,360,144,-.5,Y,23)
 txt(h,360,hero?209:252,hero?63:45,I,900);txt(h2,360,hero?281:322,54,A,900)
 art();g.save();g.globalAlpha*=e((t-.18)/.36);g.translate(0,16*(1-e((t-.18)/.36)));caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
