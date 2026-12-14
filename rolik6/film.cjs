const {createCanvas,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('caveat.ttf','Hand')
const notes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(x=>x.split('|'))
const W=720,H=1280,F=24,C=createCanvas(W,H),ctx=C.getContext('2d'),ink='#242327',gray='#b3b1ac',paper='#fffdf5',Y='#ffcf32',P=Math.PI,{sin,cos}=Math
let g,t,cl=x=>Math.max(0,Math.min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x))
function path(a,pts,fill='',w=5,d=.33,color=ink){
 let k=cl((t-a)/d);if(!k)return
 let p=[]
 for(let i=1;i<pts.length;i++){
 let [x,y]=pts[i-1],[u,v]=pts[i],n=Math.ceil(Math.hypot(u-x,v-y)/4)||1
 for(let j=0;j<n;j++){let l=p.length;p.push([x+(u-x)*j/n+.86*sin(l*.37+x*.04),y+(v-y)*j/n+.79*cos(l*.43+y*.03)])}}
 p.push(pts.at(-1))
 g.beginPath();for(let i=0;i<Math.ceil(p.length*k);i++)g.lineTo(...p[i])
 if(fill&&k===1){g.fillStyle=paper;g.fill();g.save();g.clip();g.globalAlpha=.88;g.fillStyle=fill;g.fill();g.strokeStyle='#0000000c';g.lineWidth=7;for(let i=Math.min(...pts.map(v=>v[0]));i<Math.max(...pts.map(v=>v[0]))+230;i+=22){g.beginPath();g.moveTo(i,0);g.lineTo(i-220,900);g.stroke()}g.restore()
 g.beginPath();p.forEach(z=>g.lineTo(...z))}
 g.lineWidth=w;g.strokeStyle=color;g.stroke()
}
const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
function oval(a,x,y,w,h,c=paper,l=4){path(a,seq(70,k=>[x+w*cos(2*P*k),y+h*sin(2*P*k)]),c,l)}
function line(a,x,y,u,v,w=4,c=ink){path(a,[[x,y],[u,v]],'',w,.29,c)}
function arrow(a,x,y,u,v){line(a,x,y,u,v,7);let b=Math.atan2(v-y,u-x);for(let z of [-.6,.6])line(a+.25,u,v,u-24*cos(b+z),v-24*sin(b+z),6)}
function label(a,s,x,y,size,max=630,d=.45,c=ink){
 if(t<=a)return
 g.font='bold '+size+'px Hand';let L=g.measureText(s).width
 g.save();g.translate(x,y);g.scale(Math.min(1,max/L),1);g.fillStyle=c;g.textAlign='left'
 let q=cl((t-a)/d)*s.length
 if(q>=s.length)g.fillText(s,-L/2,0)
 else {let start=-L/2;for(let i=0;i<q;i++){let b=cl(q-i);g.save();g.translate(start,0);g.scale(1,b);g.fillText(s[i],0,0);g.restore();start+=g.measureText(s[i]).width}}
 g.restore()
}
function place(x,y,s,r,fn){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fn();g.restore()}
function bee(a,x,y,s=1,r=0){place(x,y,s,r,()=>{
 for(let z of [-1,0,1])path(a+.38,[[z*28,20],[z*37-16,65],[z*37-36,70]],'',5)
 for(let z of [-1,1])place(-3,-34,1,z*.64-.44,()=>{oval(a+.14,0,-49,34,63,'#ecebe7');line(a+.5,0,-9,0,-92,2)})
 path(a,[[-86,-9],[-121,6],[-82,18]],ink)
 oval(a,-23,0,82,52,Y)
 for(let i=0;i<3;i++){let x=-72+i*36,h=i?48:38;path(a+.32+i*.08,seq(25,k=>[x-12*sin(P*k),-h+2*k*h]),'',16)}
 oval(a+.46,58,-6,42,44,ink);oval(a+.78,75,-14,8,10,paper,1)
 for(let z of [0,1]){path(a+.66,[[68,-41],[78+z*28,-83+z*24],[96+z*26,-90+z*27]],'',4);oval(a+.92,96+z*26,-90+z*27,5,5,ink)}
})}
function flower(a,x,y,s){place(x,y,s,0,()=>{line(a,0,0,0,138,7);for(let z of [-1,1])place(0,105,1,z*.95,()=>oval(a+.3,0,-39,18,44,gray))
 for(let i=0;i<8;i++)place(0,0,1,i*P/4,()=>oval(a+i*.09,0,-44,22,44));oval(a+.79,0,0,33,33,Y)})}
function sun(a,x,y,s=1){place(x,y,s,0,()=>{oval(a,0,0,45,45,Y);for(let i=0;i<12;i++)place(0,0,1,i*P/6,()=>line(a+.18+i*.03,59,0,78,0))})}
function hex(a,x,y,r,c){path(a,seq(6,i=>[x+r*cos(i*2*P),y+r*sin(i*2*P)]),c,5)}
function honey(a,x,y,s,c){place(x,y,s,0,()=>{
 path(a,[[-59,-97],[-60,-63],[-83,-42],[-80,99],[-65,115],[67,114],[81,96],[82,-44],[58,-64],[59,-97],[-59,-97]],c)
 path(a+.32,[[-73,-121],[71,-121],[71,-89],[-73,-89],[-73,-121]],gray)
 for(let n=-60;n<=60;n+=14)line(a+.57,n,-116,n,-97,2)
 hex(a+.65,0,20,53,paper);bee(a+.94,2,22,.31);line(a+.81,-63,-24,-63,36,9,paper)})}
function drop(a,x,y,s){place(x,y,s,0,()=>{path(a,seq(100,k=>[sin(k*2*P)*82*(1-.5*cos(k*2*P)),-126*cos(k*2*P)]),Y,6,.67);path(a+.7,[[ -54,22],[-54,51],[-39,72]],'',11,.3,paper)})}
function hive(a,x,y,s){place(x,y,s,0,()=>{for(let i=0;i<4;i++){let w=105-13*i,b=86-i*49;path(a+i*.16,[[-w,b],[-w,b-51],[w,b-51],[w,b],[-w,b]],i%2?paper:Y)}
path(a+.66,[[-119,-106],[0,-171],[119,-106],[-119,-106]],gray);oval(a+.98,0,61,24,17,ink)})}
function trail(a,fn,n=26){for(let i=0;i<n;i++)line(a+i*.052,...fn(i/n),...fn((i+.53)/n),4)}
function art(j){
let k=cl((t-1)/6),p=(t*.36)%1
if(j===0||j===17){
 trail(.1,u=>[340+255*sin(2*P*u),530+137*sin(4*P*u)],38)
 bee(-.4,348+42*sin(1.3*t),513+22*cos(t*2),1.48,-.17+.09*sin(t*2))
 for(let z of [-1,1])for(let i=0;i<3;i++)line(1.4+i*.12,349+z*202,329+i*26,353+z*(229+i*5),303+i*35)
 if(j===17)drop(1.2,361,670,.34)
}else if(j===1){
 for(let z of [-1,1]){place(360,535,z===1?1:1,0,()=>{g.scale(z,1);path(.1,[[0,-63],[84,-91],[221,-95],[242,142],[106,137],[0,166],[0,-63]],gray)
 path(.46,[[0,-63],[95,-117],[204,-127],[224,107],[88,115],[0,166],[0,-63]],paper)
 for(let i=0;i<5;i++)line(.96+i*.12,30,-32+i*34,181,-73+i*34,4,gray)})}
 bee(.34,367,349+12*sin(t*2),.73,-.2);label(2,'16',458,569,91,150)
}else if(j===2||j===7){
 path(.1,[[58,602],[186,335],[269,491],[344,394],[482,616],[58,602]],gray)
 path(.48,[[129,453],[186,335],[242,443],[202,425],[179,459],[162,422],[129,453]],paper)
 line(.6,340,671,340,491,24);for(let i=0;i<3;i++)oval(.8+i*.18,341+51*(i-1),500-58*(i%2),56,66,i===1?Y:paper)
 hive(1,539,600,.88);trail(1.2,u=>[113+407*u,408-98*sin(P*u)])
 bee(.16,112+k*407,405-98*sin(P*k),.49,-.41*cos(k*P))
}else if(j===3||j===16){
 flower(.1,492,559,1.14);bee(.1,259+63*k,438+46*k+13*sin(t*2),1.12,.13)
 if(j===16)drop(1.5,238,656,.48)
 else for(let i=0;i<4;i++)line(1+i*.13,124+i*37,326,93+i*42,281,7,Y)
}else if(j===4||j===5){
 let r=j===4?71:110
 if(j===4){for(let m=-2;m<=2;m++)for(let n=-1;n<=1;n++)if(!(m%2&&n===1))hex(.06*(m+2)+.18*(n+1),360+1.5*r*m,508+1.732*r*(n+.5*Math.abs(m%2)),r,!m&&!n?Y:paper)
 bee(1.8,553,391+10*sin(t),.67,-.51)}
 else {for(let n=0;n<3;n++){let a=n*P*2/3;hex(.4*n,360+r*cos(a),520+r*sin(a),r,n?paper:Y);label(1.3+n*.26,'120°',360+111*cos(a),533+111*sin(a),42,112)}oval(2,360,520,11,11,ink)}
}else if(j===6||j===13){
 flower(.1,155,556,1);if(j===6)hive(.64,534,582,.93);else honey(.7,532,567,.94,Y)
 trail(.35,u=>[139+379*u,446-110*sin(P*u)])
 bee(.18,153+340*k,449-111*sin(P*k),.61,-.48*cos(P*k))
 if(j===13)for(let i=0;i<3;i++)drop(1+i*.2,290+i*55,540+26*i,.24-i*.05)
}else if(j===8){
 for(let z of [-1,1])trail(.2,u=>[360+z*187*sin(P*u),397+265*u-84*sin(2*P*u)],24)
 line(.1,359,663,360,397,28,Y);arrow(.56,360,664,360,395)
 let v=p<.43?p/.43:(p-.43)/.57,z=Math.floor(t*.36)%2?1:-1
 bee(.01,p<.43?360+9*sin(t*26):360+z*187*sin(P*v),p<.43?661-264*v:397+265*v-84*sin(2*P*v),.55,p<.43?-1.57+.18*sin(25*t):Math.atan2(265-528*cos(2*P*v),z*587*cos(P*v)))
}else if(j===9||j===10){
 sun(.1,510,323,.7);hex(.2,196,546,124,paper);hive(.45,508,633,.53)
 for(let x of [196,508])trail(.43,u=>[x,568-201*u],14)
 let b=j===10?1:0
 for(let x of [196,508]){arrow(1,x,561,x+124*b,380+57*b);if(b)label(1.8,'45°',x+43,412,39)}
 bee(1.4,196+61*b,499,.46,-P/2+b*P/4)
 label(1,'в улье',197,727,41);label(1,'снаружи',514,727,41)
}else if(j===11){
 for(let i=0;i<2;i++){let y=400+i*203,u=i?534:320;line(i*.5,116,y,u,y,19,Y);arrow(.4+i*.5,116,y,u,y);flower(.56+i*.5,u+65,y,.47);bee(.13,117+cl((t%4)/(1+i*1.1))*(u-127),y+6*sin(23*t),.49)}
}else if(j===12){
 path(.1,[[105,313],[615,313],[615,629],[105,629],[105,313]],paper)
 line(.47,355,630,355,693,22);line(.7,265,695,460,695,10)
 for(let i=0;i<8;i++){let x=168+i*51;line(.8+i*.13,x,571,x+35*sin(i),400+46*sin(i),6,i===4?ink:gray)}
 bee(.6,349,492,.69,-1.47);label(2,'200',512,393,61)
}else if(j===14){
 ;['#fff1ae',Y,'#817052'].forEach((c,i)=>honey(.46*i,166+i*193,531+25*cos(i*3),1,c))
}else if(j===15){
 honey(.15,237,507,1.3,Y);place(494,490,1,.43,()=>{line(.45,0,-182,0,12,16);oval(.8,0,5,49,82,gray);oval(1,0,14,34,58,Y)})
 drop(1.7,477,637+22*sin(t*2),.48)
}}
const times=[0]
for(let [,s] of notes)times.push(times.at(-1)+Math.max(7,Math.ceil(s.length/14)+2))
for(let i=1;i<times.length;i++)times[i]-=Math.floor(i*7/18)
const total=times.at(-1)+5
function sheet(j,u){
 t=u;const [title,body,em,ref]=notes[j]
 g.lineCap='round';g.lineJoin='round'
 path(-.25,[[47,146],[174,140],[168,241],[49,238],[73,189],[47,146]],Y)
 path(-.25,[[667,143],[545,139],[552,239],[674,236],[644,186],[667,143]],Y)
 path(-.15,[[82,118],[635,115],[639,218],[86,224],[82,118]],paper,5)
 label(.13,title,360,190,69,527,.64)
 art(j)
 line(1.02,82,793,629,788,36,Y);label(1.27,em,358,798,49,575,.76)
 let rows=[''];g.font='bold 45px Hand'
 for(let w of body.split(' ')){let r=(rows.at(-1)+' '+w).trim();if(g.measureText(r).width>593)rows.push(w);else rows[rows.length-1]=r}
 if(rows.length>6)throw Error(body)
 rows.forEach((s,i)=>label(.46+i*.29,s,353,884+i*48,45,590,.42))
 label(2.16,ref,356,1180,33,600,.46,'#555452')
}
let tiles=[],pos=i=>[360+Math.floor(i/3)%2*1440+(Math.floor(i/3)%2?-1:1)*720*(i%3),640+1280*Math.floor(i/3)]
const dot=createCanvas(26,26),dc=dot.getContext('2d');dc.fillStyle='#cec9bb';dc.beginPath();dc.arc(13,13,1.3,0,2*P);dc.fill()
const pat=ctx.createPattern(dot,'repeat')
function frame(sec){
 let j=Math.min(17,times.findLastIndex(a=>a<=sec)),u=sec-times[j],left=times[j+1]-sec
 let [x,y]=pos(j),[nx,ny]=pos(Math.min(j+1,17)),m=j===17?0:ease(1-left/.92),z=ease((sec-times[18])/2.3)
 x+=(nx-x)*m;y+=(ny-y)*m;x+=(1080-x)*z;y+=(3840-y)*z
 let scale=(1-.065*sin(P*m))*(1-z)+.139*z
 g=ctx;g.fillStyle=paper;g.fillRect(0,0,W,H);g.save();g.translate(360,640);g.scale(scale,scale);g.translate(-x,-y)
 g.fillStyle=pat;g.fillRect(x-365/scale,y-645/scale,730/scale,1290/scale)
 for(let i=0;i<=j;i++){let [a,b]=pos(i);if(Math.abs(a-x)>360/scale+360||Math.abs(b-y)>640/scale+640)continue
 if(i===j&&!z&& (u<3.2||[0,1,2,3,6,7,8,11,13,15,16,17].includes(j))){g.save();g.translate(a-360,b-640);sheet(i,u);g.restore()}
 else{if(!tiles[i]){let c=createCanvas(W,H);g=c.getContext('2d');sheet(i,7);tiles[i]=c;g=ctx}g.drawImage(tiles[i],a-360,b-640)}}
 g.restore();t=10
 if(z===1){label(0,'Пчёлы',360,92,68);label(0,'Подпишись, тут интересно!',360,1242,47)}
 label(0,'@znlbdvabdullah',541,58,35,285)
 if(!z)label(0,String(j+1).padStart(2,'0')+' / 18',99,57,33)
 g.fillStyle=Y;g.fillRect(0,1270,W*sec/total,10)
 return C.data()
}
if(process.argv[2]==='preview'){for(let i=0;i<18;i++)process.stdout.write(frame(times[i]+4))}
else if(process.argv[2]==='time')console.log(total)
else (async()=>{for(let f=0;f<total*F;f++)if(!process.stdout.write(frame(f/F)))await new Promise(r=>process.stdout.once('drain',r))})()
