const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(let f of [600,800,900])GlobalFonts.registerFromPath(f+'.ttf','M'+f)
const c=createCanvas(720,1280),g=c.getContext('2d'),I='#18392f',A='#496032',D='#275048',G='#547128',T='#17655a',W='#fff7da',Y='#ffbf2c',O='#e98913',B='#bce4ab',pi=Math.PI,{cos,sin}=Math
let total=0,t,i
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{let [d,tag,h,h2,sub]=l.split('|'),start=total;total+=+d;return {d:+d,tag,h,h2,sub,start}})
const clamp=x=>Math.min(1,Math.max(0,x)),e=x=>clamp(x)**2*(3-2*clamp(x)),pop=a=>{let x=clamp((t-a)/.58)-1;return e(x+1)}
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
function flower(){
 for(let n=0;n<2;n++)for(let j=0;j<16;j++)place(0,0,n?.73:1,j*pi/8+n*.19+.07*sin(t),()=>{
 path('M0 0 Q-50 -103 -14 -133 Q0 -147 14 -133Q50 -103 0 0',n?'#ffba21':'#f4881b',3)
 path('M0 -46L0 -104',null,3,'#bd571b')})
 oval(0,0,47,47,amber,5)
 for(let j=0;j<26;j++)oval(7*Math.sqrt(j)*cos(2.4*j),7*Math.sqrt(j)*sin(2.4*j),4,4,Y)
}
let sec=0
function wash(y,h,c1,c2){let z=g.createLinearGradient(0,y,0,y+h);z.addColorStop(0,c1);z.addColorStop(1,c2);return z}
function glow(x,y,r,c){let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,c);z.addColorStop(1,'#ffde8800');oval(x,y,r,r,z)}
function blade(x,y,s,r,flip=0){place(x,y,s,r,()=>{
 g.scale(.08+.92*Math.abs(cos(flip)),1)
 let rev=cos(flip)<0
 path('M0 0Q-69 -94 4 -207Q56 -87 0 0',rev?'#dde0c4':'#859648',3)
 path('M0 0Q-6 -99 4 -207Q56 -87 0 0',rev?'#aab99b':'#426541')
 path('M0 7Q-8 -79 3 -182',null,2.4,'#fff2bb')
})}
function twig(x,y,s,r,flip=false){place(x,y,s,r+.034*sin(sec*1.7),()=>{
 path('M-244 97Q-52 57 178 -103',null,10,'#785233')
 for(let j=0;j<5;j++)for(let d of [-1,1])blade(j*85-175,76-31*j-2.7*j*j,.95-j*.06,d===1?.44+j*.07:2.08-j*.09,flip?1.67+1.56*sin(1.38*t-j*.36+d*.26):0)
 blade(130,-72,.85,.98);fruit(-68,107,.66,-.28);fruit(0,81,.57,.17)
})}
function tree(x,y,s){
 place(x,y,s,0,()=>{
 oval(0,2,234,20,'#253d283b')
 path('M-147 5Q-39 -8 -59 -139Q-69 -220 -205 -283Q-84 -265 -16 -193Q16 -270 -38 -350Q44 -316 39 -220Q125 -330 212 -302Q45 -226 57 -144Q93 -116 179 -171Q131 -109 59 -89Q37 -25 134 3L47 -4L74 17L-11 0L-71 15L-44 -5Z','#785439',5)
 path('M-98 2Q17 -33 -30 -137Q-53 -195 -147 -255Q-26 -197 4 -124Q42 -39 -98 2M29 -22Q-7 -67 21 -167Q-49 -56 29 -22','#422f24')
 path('M-28 1Q79 -36 32 -130Q8 -196 127 -279M-61 -17Q10 -75 -71 -185M82 -4Q14 -27 45 -101',null,7,'#b99156')
 for(let [x1,y1,q] of [[-198,-275,.92],[181,-277,.88],[73,-354,1],[-88,-354,1.08],[1,-282,1.1],[211,-201,.55],[-218,-214,.58]]){
 place(x1,y1,q,.022*sin(sec+x1),()=>{
 for(let j=0;j<16;j++)oval(79*cos(j*2.4),44*sin(j*2.4),48,41,j%3?'#3e5a36':'#4e6432')
 for(let j=0;j<56;j++){let v=j*2.4,l=Math.sqrt(j/56);place(114*l*cos(v),66*l*sin(v)-15,1,v+.13*sin(sec+j),()=>oval(0,0,6,20,['#899b53','#acb666','#728848','#bfbd7c'][j%4]))}
 })}
 })}
function landscape(night){
 g.fillStyle=wash(0,1100,night?'#092e31':'#bfd0ad',night?'#416451':'#f9d692');g.fillRect(0,0,720,1280)
 let x=526+30*sin(sec*.13)
 glow(x,470,340,night?'#f4cb7355':'#fffad4');if(!night)oval(x,470,96,96,'#fff3bb')
 for(let j=0;j<3;j++)place(-25+20*sin(sec*.16+j),j*90,1,0,()=>{
 path(['M-50 610 Q80 450 346 620T800 543 V1350H-50Z','M-50 640Q302 690 514 535Q628 464 800 590V1350H-50Z','M-50 490Q130 458 519 616T800 580V1350H-50Z'][j],night?['#294c40','#1a4038','#0f312d'][j]:['#acaf69','#798e51','#536e41'][j])
 if(j==1)for(let [x,y,h] of [[622,502,1],[671,508,1.4],[708,528,.8],[82,662,1.25],[115,659,.86]])place(x,y,h,0,()=>path('M0 6Q-37 -25 0 -151Q37 -25 0 6',night?I:'#395438'))
 })
 path('M0 818Q359 742 720 828V1280H0Z',wash(780,480,night?'#122f29':'#334e33','#0e2925'))
 for(let j=0;j<39;j++)oval(10+(j*147%710)+13*cos(sec+j),831-(sec*14+j*153)%745,1+j%3,1+j%3,'#fff0ab9a')
}
function lamp(){
 glow(359,502,340,'#ffbd3dcc')
 place(360,580,1+.013*sin(3*t),0,()=>{
 path('M-119 -200Q-102 -135 -164 -42Q-220 76 -96 147H96Q220 76 164 -42Q102 -135 119 -200Z','#fff2c52a',6,gold)
 path('M-99 -151Q-100 -102 -142 -33Q-171 31 -137 66',null,10,'#fffbd885')
 box(0,120,21,130,6,amber,5)
 path('M-133 4Q0 24 123 0Q102 108 -68 79Q-112 73 -133 4Z','#c88332',5)
 path('M110 10C233 -81 179 110 67 64',null,13,'#c88332')
 path('M-24 0L-28 -44',null,12,I)
 place(-26,-48,1+.06*sin(t*6),.07*sin(t*5),()=>{
 glow(0,-32,145,'#ffce41')
 path('M0 12C-69 -2 -5 -89 -15 -122C24 -80 62 -2 0 12','#ffad23')
 path('M0 12Q-31 6 -1 -64Q43 -6 0 12','#fffde3')})
 for(let z of [-200,152,188])box(0,z,z===188?321:267,27,13,'#ce963e',4)
 box(0,170,233,24,7,gold,4)
 })}
function rings(){
 place(360,592,.92+.09*e(t/7),.08*sin(t*.4),()=>{
 for(let n=17;n>=0;n--){let p=new Path2D()
 for(let j=0;j<=96;j++){let q=j*pi/48,r=(26+12*n)*(1+.065*sin(q*5+n*.12)+.048*sin(3*q));p[j?'lineTo':'moveTo'](r*cos(q),.91*r*sin(q))}
 paint(p,n>15?'#60402c':n%2?'#d7a564':'#edc586',2,'#94613f')}
 place(0,0,e((t-.8)/3),0,()=>path('M-126 0Q-144 -95 -42 -86Q20 -126 58 -66Q146 -96 106 26Q105 126 36 96Q-108 117 -81 27Z','#392a21',7,'#8f5935'))
 })}
function art(){
 let f=sin(t*1.6),a=pop(.12),b=pop(.95),k=e(t/scenes[i].d)
 if(i===0)lamp()
 if(i===1||i===2)tree(356,813,1+.11*k)
 if(i===3)rings()
 if(i===4||i===5){
 tree(i===4?337:197,805,i===4?1.16:1.17)
 if(i===4){
 for(let j=0;j<5;j++){let v=(t*.33+j*.2)%1;oval(397-34*sin(v*5),773-262*v,6,11,'#c9eeea')}
 }else{
 place(341,803,.14+.86*e(t/5),.05*f,()=>{
 path('M0 0Q28 -111 -15 -269',null,10,I)
 for(let j=0;j<5;j++)blade(5,-40-j*47,.72-.065*j,(j%2?-1:1)*.86)
 })}}
 if(i===6||i===8)twig(341,620,.88+.07*k,-.19,i===6)
 if(i===7){
 blade(225,786,2.1,.48,pi)
 place(454,555,b,0,()=>{
 path('M106 100L212 221',null,37,I);oval(0,0,150,150,'#83916a',8)
 for(let j=0;j<13;j++){let u=j*2.4;place(29*Math.sqrt(j)*cos(u),29*Math.sqrt(j)*sin(u),1,u,()=>{
 oval(0,0,39,39,'#dedfc7',2);for(let z=0;z<12;z++)place(0,0,1,z*pi/6,()=>box(0,18,2,34,1,'#a2aa8c'))
 oval(0,0,6,6,pine)})}
 oval(0,0,150,150,null,8);sparkle(40,-57,1.3)})}
 if(i===9){
 blade(211,713,1.47,.36);fruit(495,635,1.26,.24)
 place(356,515,b,.1*f,()=>{for(let j=0;j<6;j++){let u=j*pi/3;path('M0 0L'+(87*cos(u))+' '+(87*sin(u)),null,6,I)}
 for(let j=0;j<6;j++)oval(87*cos(j*pi/3),87*sin(j*pi/3),20,20,j%2?gold:W,5)
 oval(0,0,37,37,dark,5)})
 chip('ПОЛИФЕНОЛЫ',360,827,1.8,Y)
 }
 if(i===10){
 place(331,632,1,0,()=>{
 oval(150,0,88,70,null,25,W)
 path('M-177 -51L-143 81Q-128 145 0 145Q128 145 143 81L177 -51Z',W,6)
 oval(0,-51,177,49,W,6);oval(0,-50,159,38,'#a15e21')
 blade(-16,113,.61,.5);blade(-16,113,.48,-.48)
 for(let j=-1;j<2;j++)place(j*68,-105+10*sin(t*2+j),1,0,()=>path('M0 0C48 -59 -33 -78 0 -163',null,9,'#fffae6ab'))
 }) }
 if(i===11||i===12){
 oval(360,804,254,26,'#102e2688')
 if(i===11)twig(255,618,.56,-.52)
 else {for(let j=0;j<2;j++)place(200+j*112,507+j*151,pop(.15+.45*j)*.68,0,flower)}
 bottle(471,567+4*f,1.42+.04*k)
 sparkle(558,414,1.1);sparkle(361,709,.85)
 }
 if(i===13){tree(344,815,.96);twig(160,753,.57,-.2,true)}
}
const pine='#516347'
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#ffda86':W});if(word.lastIndexOf('*')>0)emph=false}
 let h=rows.length*41+48,y=1007
 box(360,y,649,h,29,"#102c26")
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(s){
 sec=s;i=scenes.findLastIndex(r=>s>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=s-start
 g.lineCap='round';g.lineJoin='round'
 let night=i===0||i===11||i===12
 landscape(night)
 g.save();g.globalAlpha=(i?e(t/.45):1)*(i===13?1:e((d-t)/.41))
 art()
 chip(tag,360,127,-.55,night?Y:I,22)
 txt(h,360,224,i===1?73:51,night?W:I,900,628)
 txt(h2,360,286,45,night?gold:dark,800,628)
 g.globalAlpha*=e((t-.05)/.36);caption(sub);g.restore()
 txt('@znlbdvabdullah',565,60,24,night?W:I,600)
 if(i===11||i===12)txt('БАД. Не является лекарственным средством.',360,1170,22,W,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
