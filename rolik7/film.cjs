const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('regular.ttf','Print')
GlobalFonts.registerFromPath('italic.ttf','Italic')
let time=0
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{let [d,p,title,body,cap,ref]=l.split('|'),start=time;time+=+d;return {d:+d,p,title,body,cap,ref,start}})
const C=()=>createCanvas(720,1280),canvas=C(),g=canvas.getContext('2d'),paper=C(),G=paper.getContext('2d')
const {sin,cos,PI}=Math,ink='#2e211b',rust='#8b401f',teal='#30585b',cream='#faf1dc',cl=x=>Math.max(0,Math.min(x,1)),ease=x=>cl(x)**2*(3-2*cl(x))
let seed=111,random=()=> (seed=seed*16807%2147483647)/2147483647
const data=G.createImageData(720,1280)
for(let i=0;i<720*1280;i++){let x=i%720,y=i/720,n=random()*10-5-14*((x-360)**2/360**2+(y-640)**2/640**2)**2/4;data.data.set([251+n,243+n,222+n,255],i*4)}
G.putImageData(data,0,0)
for(let [x,c] of [[22,'#74432688'],[27,'#74432655'],[34,'#74432699']]){G.strokeStyle=c;G.strokeRect(x,x,720-2*x,1280-2*x)}
for(let x of [49,671])for(let y of [49,1231]){G.save();G.translate(x,y);G.strokeStyle=rust;for(let i=0;i<8;i++){G.rotate(PI/4);G.beginPath();G.ellipse(9,0,9,3,0,0,PI*2);G.stroke()}G.restore()}
function path(pts,c=ink,w=2){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let p of pts)g.lineTo(...p);g.stroke()}
function circ(x,y,r,c=rust,w=2,h=r){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,h,0,0,PI*2);g.stroke()}
function text(s,x,y,size,c=ink,font='Print',max=598){g.fillStyle=c;g.font=size+'px '+font;g.textAlign='center';g.fillText(s,x,y,max)}
function rule(y){for(let z of [-1,1]){path([[360+z*38,y],[360+z*263,y]],rust,1);path([[360+z*175,y+5],[360+z*263,y+5]],rust,.7)}
for(let i=-1;i<=1;i++)circ(360+i*16,y,11,rust,1.3,4)}
let pics=[]
function cuts(img,j){
 let c=createCanvas(406,406),h=c.getContext('2d');h.drawImage(img,j%3*418+6,Math.floor(j/3)*418+6,406,406,0,0,406,406)
 let imgd=h.getImageData(0,0,406,406),v=imgd.data, layers=[]
 for(let b=0;b<3;b++){
 let o=createCanvas(406,406),a=o.getContext('2d'),f=a.createImageData(406,406)
 for(let i=0;i<406**2;i++){let x=i%406,y=Math.floor(i/406),k=i*4,L=(v[k]+2*v[k+1]+v[k+2])/4,d=cl((250-L)/220),edge=Math.abs(v[k+1]-v[k+5])+Math.abs(v[k+1]-v[k+1625]),w=sin(y*1.72+x*.49+3*sin(x*.05)+sin(.05*y)),q=cos(x*1.68-y*.64+2*sin(.08*y))
 let alpha=b===0?cl(edge/122)*.93:b===1?cl(d*1.1+.25*w+.16*q-.1)*cl(d*8):cl((v[k]-v[k+2])/117)*.65
 f.data.set(b===2?[195,113,31,255*alpha]:[42,29,21,255*alpha],k)}
 a.putImageData(f,0,0);layers.push(o)}
 return layers
}
function plate(j,x,y,s,t){
 for(let b=0;b<3;b++){
 let u=cl((t-[0,.53,1.6][b])/[.88,1.32,1.45][b]);if(!u)continue
 g.save();g.translate(x-s/2,y-s/2);if(u<1){g.beginPath();g.moveTo(0,0);for(let n=0;n<=s;n+=3)g.lineTo(n,(u*1.36-.18)*s+.24*(n-s/2)+7*sin(n*.21)+4*sin(.74*n));g.lineTo(s,0);g.clip()}
 g.globalCompositeOperation='multiply';g.drawImage(pics[j][b],0,0,s,s);g.restore()}}
function ray(x,y,r,t){for(let i=0;i<48;i++){let a=PI*i/24,b=r+(i%2?7:16)+4*sin(t);path([[x+(r+3)*cos(a),y+(r+3)*sin(a)],[x+b*cos(a),y+b*sin(a)]],rust,1.4)}circ(x,y,r,rust)}
function trace(fn,t,c,w){path(Array.from({length:Math.floor(150*cl(t))+1},(_,i)=>fn(i/150)),c,w)}
function art(p,t,i){
 if(!isNaN(+p)){
 plate(+p,360,485, i===0?520:499,t+(i?0:.78))
 if(i===4&&t>2){let r=55*ease((t-2)/.65);circ(405,347,r,rust,3);circ(405,347,r+5,rust,1);path([[456,331],[538,279],[609,279]],rust);text('жир',572,264,27,rust,'Italic')}
 if(i===8&&t>3){circ(561,408,44+3*sin(3*t),teal,2)}
 if(i===5&&t>3){for(let x of [230,426]){let s=68+9*sin(2*t);circ(x,664,s,teal,2,20)}}
 }else if(p==='pair'){plate(0,201,465,306,t);plate(2,519,465,301,t-.4);path([[360,363],[360,602]],rust,1);text('I',202,665,38,rust);text('II',516,665,38,rust)}
 else if(p==='nose'){plate(5,433,468,457,t);for(let j=0;j<4;j++){let f=u=>[399-240*u,384+j*9-u*65+12*sin(6*u+t+j)]
 trace(f,(t-1-j*.3)/1.8,teal,1.5);if(t>2){let u=((t-2)*.34+j/4)%1;circ(...f(u),4,teal,3)}}text('H₂O',148,442,46,teal,'Italic')}
 else if(p==='temp'){
 ray(545,330,38,t);for(let k=0;k<6;k++)path([[113,417+k*44],[615,417+k*44]],'#8f664866',1)
 let fn=u=>[114+490*u,629-217*ease(u)+4*sin(u*8)]
 let u=cl((t-.3)/6.7);trace(fn,u,rust,5);circ(...fn(u),10,rust,3)
 text('утро',145,696,32,ink,'Italic');text('вечер',565,696,32,ink,'Italic')
 text('≈ 6 °C',227,354,67,rust);text('схема',368,706,24,teal,'Italic')
 }else if(p==='night'){
 plate(7,354,500,425,t);g.save();g.globalAlpha=ease((t-2)/3)*.85
 g.beginPath();g.ellipse(360,492,250,242,0,0,PI*2);g.clip();g.globalCompositeOperation='multiply';g.fillStyle='#8098ad';g.fillRect(90,236,550,510)
 g.globalCompositeOperation='source-over';g.fillStyle=cream;for(let j=0;j<32;j++){let x=160+(j*73)%401,y=283+(j*43)%138;g.fillRect(x,y,3,3)}
 g.beginPath();g.arc(445,360,33,1.25,4.95);g.bezierCurveTo(422,359,446,390,457,391);g.fill();g.restore()
 for(let n=0;n<3;n++)trace(u=>[283+43*n+6*sin(8*u+t),482-97*u],(t-4)/2,cream,2)
 }else if(p==='blood'){
 circ(360,487,235,ink,2);circ(360,487,242,rust,1)
 g.save();g.beginPath();g.arc(360,487,232,0,2*PI);g.clip()
 for(let m=0;m<6;m++)for(let n=0;n<6;n++){g.save();g.translate(86+m*105+24*sin(n)+t*5,268+n*85+17*sin(m*7+n));g.rotate(sin(m+n*2)+t*.1);g.scale(.65+.3*ease(t-2),.65+.3*ease(t-2));circ(0,0,47,rust,2,27);for(let j=1;j<12;j++)circ(0,j*.39,47-j*3.7,'#87432ac0',1.25,27-j*2.15);g.restore()}g.restore()
 }else{
 for(let j=0;j<2;j++){let x=209+j*302
 for(let z of [-1,1]){
 for(let l=0;l<2;l++)trace(u=>[x+z*(18+74*u+l*21),494-141*u+l*10],t-.45*j,l?teal:rust, l&&j?0.01:19)
 path([[x+z*17,499],[x+z*17,656]],rust,22)
 for(let k=0;k<17;k++)path([[x+z*7,512+k*8],[x+z*26,506+k*8]],cream,1)
 }
 if(j&&t>2){circ(x+92,360,41,teal,2);path([[x+67,324],[482,283]],teal);text('фрагмент',461,271,27,teal,'Italic')}
 } }
}
function frame(sec){
 let i=scenes.findLastIndex(r=>r.start<=sec),{title,p,start,d,cap,body,ref}=scenes[i],t=sec-start
 g.drawImage(paper,0,0)
 text('ТАБЛ.  '+['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII'][i],125,94,23,rust)
 text('@znlbdvabdullah',528,94,26,ink,'Italic',270)
 g.save();g.globalAlpha=Math.min(i?ease(t/.36):1,i===17?1:ease((d-t)/.45))
 if(i===0){text('Всевышний Аллах',360,160,43);text('говорит в Коране',360,208,43)}
 else text(title,360,182,53)
 g.save();g.translate(360,489);let sc=1+.025*sin(PI*t/d);g.scale(sc,sc);g.translate(-360,-489);art(p,t,i);g.restore()
 rule(761);text(cap,360,813,i===0?36:32,rust,'Italic')
 g.font='36px Print';let rows=['']
 for(let word of body.split(' ')){let a=(rows.at(-1)+' '+word).trim();if(g.measureText(a).width>595)rows.push(word);else rows[rows.length-1]=a}
 if(rows.length>6)throw Error(title)
 let q=i===0||i===17
 if(q)rows=['«Неужели они не видят,','как созданы верблюды?»']
 rows.forEach((s,j)=>text(s,360,1009+(j-(rows.length-1)/2)*(q?65:46),q?46:36))
 rule(1159);text(ref,360,1210,i===17?36:26,teal,'Italic');g.restore()
 return canvas.data()
}
;(async()=>{let img=await loadImage('atlas.png');pics=Array.from({length:9},(_,i)=>cuts(img,i))
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+6))}
else for(let i=0;i<time*24;i++)if(!process.stdout.write(frame(i/24)))await new Promise(r=>process.stdout.once('drain',r))})()
