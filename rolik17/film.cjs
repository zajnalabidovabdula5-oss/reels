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
function backdrop(sec){
 const grad=g.createLinearGradient(0,0,0,1150)
 for(let [p,v] of [[0,'#c7da9c'],[.3,'#fff6ce'],[.65,'#ffe19a'],[1,'#b3c470']])grad.addColorStop(p,v)
 g.fillStyle=grad;g.fillRect(0,0,720,1280)
 let sway=sin(sec*.47)
 for(let j=0;j<3;j++)oval(360,599,320-j*39,320-j*39,['#fffef329','#fffde542','#ffffedab'][j])
 for(let j=0;j<3;j++)place(-17+sway*(6+4*j),j*90,1,0,()=>{
 path(['M-50 661Q148 746 292 702T800 650V1300H-50Z','M-50 630Q124 574 364 698T800 650V1300H-50Z','M-50 684Q195 770 428 664T800 616V1300H-50Z'][j],['#c4c475','#9aad59','#6c8c42'][j])
 if(j===1)for(let [x,y,s] of [[62,643,1],[103,637,.67],[637,717,.94],[686,700,1.3],[725,700,.78]])place(x,y,s,0,()=>{
 box(0,-12,7,50,2,dark);path('M0 -21 Q-37 -25 0 -169 Q39 -25 0 -21','#465f36');path('M0 -21 Q26 -29 0 -168Z','#324e32')})
 })
 path('M0 870Q346 797 720 937V1280H0Z','#395933')
 path('M0 1030Q353 968 720 866V1280H0Z','#22472e')
 for(let j=0;j<29;j++){let x=(j*273.2+15*sin(j+sec*.42))%740,y=850-((sec*13+131*j)%685);oval(x,y,2+j%5,2+j%5,'#ffffeb97')}
 for(let z of [0,1])place(z?735:-15,z?1290:0,.56,z?pi:0,()=>{
 place(0,0,1,.04*sway,()=>{
 path('M0 189Q43 69 222 -9',null,7,'#465b26')
 for(let [x,y,r] of [[24,139,2.88],[43,110,1.88],[73,74,2.52],[114,52,1.76],[149,26,2.19],[194,4,1.55]])leaf(x,y,.53,r)
 fruit(62,157,.35,-.34);fruit(95,124,.28,.16)
 })})
}
function flower(){
 for(let n=0;n<2;n++)for(let j=0;j<16;j++)place(0,0,n?.73:1,j*pi/8+n*.19+.07*sin(t),()=>{
 path('M0 0 Q-50 -103 -14 -133 Q0 -147 14 -133Q50 -103 0 0',n?'#ffba21':'#f4881b',3)
 path('M0 -46L0 -104',null,3,'#bd571b')})
 oval(0,0,47,47,amber,5)
 for(let j=0;j<26;j++)oval(7*Math.sqrt(j)*cos(2.4*j),7*Math.sqrt(j)*sin(2.4*j),4,4,Y)
}
function icon(n,x,y,s,r=0){place(x,y,s,r,()=>{
 if(n===1){leaf(0,99,1.2,.35);leaf(-6,92,.88,-.65);leaf(0,105,.8,1.02)}
 if(n===2)flower()
 if(n===3){
 path('M0 -63 Q-169 -156 -106 49Q-68 142 0 106Q68 142 106 49Q169 -156 0 -63','#df5539',6)
 path('M0 -65Q8 -114 -24 -146',null,12,'#745027');leaf(0,-85,.49,1.07)
 oval(-74,-20,12,31,'#ffb586')
 }
 if(n===4){
 path('M0 -148 C-16 -84 -98 -5 -98 42 A98 98 0 0 0 98 42 C98 -5 16 -84 0 -148Z','#93ccce',6)
 path('M-65 4Q-99 86 -14 119Q-60 77 -65 4','#ecffff')
 oval(-40,-31,10,19,W);oval(44,59,25,25,'#bee9df')
 }
 if(n===5){
 oval(0,0,129,129,Y,6);oval(0,0,116,116,W)
 for(let j=0;j<9;j++)place(0,0,1,j*pi*2/9,()=>{path('M0 -11 L-32 -97Q0 -112 32 -97Z','#ffcf33');path('M0 -76L0 -42',null,4,W)})
 }
 if(n===6){path('M0 -137L117 -95Q131 71 0 145Q-131 71 -117 -95Z',teal,7);path('M-58 -5L-9 49L65 -49',null,21,W)}
 if(n===7){
 path('M-101 26Q-98 123 0 123Q98 123 101 26Z',teal,6);oval(0,26,100,23,W,5);oval(0,27,84,14,amber)
 for(let j=-1;j<2;j++)place(j*49,-8+8*sin(t*2+j),1,0,()=>path('M0 0 C39 -60 -45 -67 1 -128',null,11,dark))
 }
})}
function orbit(){
 oval(360,587,232,232,null,3,'#be913f')
 oval(360,756,95,13,'#273b193d')
 bottle(360,590,1.01+.018*sin(t*2))
 for(let j=0;j<7;j++){
 let a=j*2*pi/7-pi/2+.065*sin(t*.71)
 place(360+232*cos(a),587+232*sin(a),pop(j*.31),0,()=>{
 oval(0,5,56,56,'#6049184a');oval(0,0,56,56,W,4);icon(j+1,0,0,.30)
 })}
}
function art(){
 let f=sin(t*1.6),a=pop(.08),b=pop(.85)
 if(i===0||i===8){orbit();return}
 if(i===9){
 bottle(196,600,a*1.28)
 ;['Для веганов','Без глютена','Без лактозы'].forEach((s,j)=>place(464,468+119*j,pop(.72+j*.9),0,()=>{
 box(0,0,341,84,42,W,4);oval(-121,0,24,24,teal);path('M-132 0L-124 9L-108 -10',null,5,W);txt(s,27,10,29,I,800,230)
 }))
 return}
 if(i===10){branch(302,597,.85);bottle(523,638,1.14);sparkle(500,397,1);sparkle(155,463,1.2);return}
 for(let j=0;j<7;j++)box(360+57*(j-3),175,48,9,5,j<i?dark:'#63804039')
 oval(360,763,160+10*f,17,'#24341832')
 if(i===1)branch(354,610,.85*a)
 if(i===2){place(360,730,a,0,()=>{path('M0 30Q-15 -75 3 -196',null,12,dark);leaf(0,24,.76,-1);leaf(0,24,.74,.98)});icon(2,360,526,1.06*a)}
 if(i===3){icon(3,315,595,a*1.22,-.11+.03*f);for(let j=0;j<6;j++)place(455+48*(j%3),720-52*Math.floor(j/3)-9*(j%2),pop(.85+j*.25),j*.31,()=>box(0,0,44,44,7,W,4))}
 if(i===4){icon(4,360,555+12*f,a*1.14);for(let j=0;j<3;j++){let u=(t*.57+j/3)%1;oval(360,745,40+118*u,6+21*u,null,5,'rgba(39,112,111,'+(1-u)+')')}}
 if(i===5){leaf(320,506,.96,1.12);icon(5,359,597,1.25*a,t*.12);icon(4,516,690,.4*b)}
 if(i===6){icon(6,360,590,1.24*a,.03*f);sparkle(222,447,1.35*b);sparkle(505,653,b)}
 if(i===7){icon(7,360,601,1.39*a);for(let j=0;j<4;j++)sparkle(360+(j%2?1:-1)*(142+j*9),430+j*47,b*.84)}
 chip(scenes[i].tag,360,815,1.32,Y,24)
}
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#ffd565':W});if(word.lastIndexOf('*')>0)emph=false}
 let h=rows.length*41+48,y=1007
 box(360,y,649,h,29,"#122f21")
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(sec){
 i=scenes.findLastIndex(r=>sec>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=sec-start
 g.lineCap='round';g.lineJoin='round'
 backdrop(sec)
 g.save();g.globalAlpha=(i?e(t/.36):1)*(i===10?1:e((d-t)/.33))
 let ingredient=i>0&&i<8
 if(ingredient)chip(i+' / 7',360,118,-.6,I,26)
 let yy=ingredient?254:193
 txt(h,360,yy,ingredient?51:60,I,900,570)
 txt(h2,360,yy+64,ingredient?46:50,A,900,605)
 art()
 g.save();g.globalAlpha*=e((t-.12)/.35);g.translate(0,14*(1-e((t-.12)/.35)));caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 txt('БАД. Не является лекарственным средством.',350,1164,24,W,800,603)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
