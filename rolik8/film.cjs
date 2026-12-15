const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('regular.ttf','Print')
GlobalFonts.registerFromPath('italic.ttf','Italic')
let time=0
GlobalFonts.registerFromPath('/usr/share/fonts/truetype/noto/NotoNaskhArabic-Regular.ttf','Naskh')
const sync=require('./sync.json')
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map((l,i)=>{let [p,title,ref,body]=l.split('|'),start=time,[frames,marks]=sync[i];time+=frames;return {p,title,body,ref,start,frames,marks}})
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
 let alpha=b===0?cl(edge/188)*.93:b===1?cl(d*.78+.25*w+.16*q-.1)*cl(d*8):cl((v[k]-v[k+2])/117)*.65
 f.data.set(b===2?[195,113,31,255*alpha]:[42,29,21,255*alpha],k)}
 a.putImageData(f,0,0);layers.push(o)}
 return layers
}
function plate(j,x,y,s,t){
 for(let b=0;b<3;b++){
 let u=cl((t+0.68-[0,.53,1.6][b])/[.88,1.32,1.45][b]);if(!u)continue
 g.save();g.translate(x-s/2,y-s/2);if(u<1){g.beginPath();g.moveTo(0,0);for(let n=0;n<=s;n+=3)g.lineTo(n,(u*1.36-.18)*s+.24*(n-s/2)+7*sin(n*.21)+4*sin(.74*n));g.lineTo(s,0);g.clip()}
 g.globalCompositeOperation='multiply';g.drawImage(pics[j][b],0,0,s,s);g.restore()}}
function ant(x,y,scale,angle,phase){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale)
 for(let z of [-1,1]){
 for(let l=-1;l<=1;l++){let a=sin(phase+l*PI)*z
 path([[l*5,0],[11*l+a*3,11*z],[18*l+a*6,20*z],[20*l+a*6,23*z]],ink,1.7)}
 path([[16,z*4],[24,z*11],[34,z*(9+sin(phase*.4)*4)]],ink,1.6)}
 for(let [a,w,h] of [[-16,12,8],[0,8,5],[13,7,7]]){circ(a,0,w,ink,1.6,h);g.fillStyle=a===-16?ink:rust;g.fill();path([[a-w*.45,-h*.5],[a+w*.35,-h*.61]],cream,.8)}g.restore()
}
const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
function diagram(p,t,m){
 if(p==='route'||p==='short'){
 let route=(k,z)=>[118+484*k,485+(z?155:-70)*sin(PI*k)]
 for(let z of [0,1]){
 path(seq(150,k=>route(k,z)),ink,28);path(seq(150,k=>route(k,z)),cream,24)
 let n=p==='short'&&!z?8:3
 if(n===8)path(seq(150,k=>route(k,z)),'#bc672e88',4+9*ease((t-m[1])/2))
 for(let a=0;a<n;a++){let v=((p==='route'?Math.max(0,t-m[2]+.5):t)/(z?5:3.4)+a/n)%2,k=v>1?2-v:v
 if(p==='route'&&t<m[2])continue
 ant(...route(k,z),.58,Math.atan2((z?155:-70)*PI*cos(PI*k),484)+(v>1?PI:0),t*18+a)}
 }
 for(let x of [115,605]){circ(x,485,26,ink);g.fillStyle=x===115?ink:rust;g.fill()}
 text('гнездо',124,548,30);text('корм',593,548,30)
 text('короткий путь',360,332,33,teal,'Italic');text('длинный путь',360,718,32,rust,'Italic')
 }else if(p==='tandem'){
 let u=cl((t-m[1]-.45)/3.2),x=330+92*ease(t/1.5)+133*u,y=133+161*ease((t-2)/2.65)+133*u
 path([[96,491],[629,491]],rust,1)
 ant(x,482,2.2,0,Math.min(t,1.5)*15+42*u)
 ant(y,482,2.2,0,cl((t-2)/2.65)*38+42*u)
 text('ведущая',x,361,34,teal,'Italic');text('ученица',y,608,34,rust,'Italic')
 if(t>4.4&&t<5.4)circ(x-66,483,26+35*(t-4.4),rust,2)
 }else if(p==='steps'){
 let e=ease((t-m[1])/2)
 ant(360,434,5,0,0)
 for(let z of [-1,1])for(let l=-1;l<=1;l++){let x=360+l*100,y=434+115*z;path([[x,y],[x+42*l*e,y+73*z*e]],rust,8)}
 text('длиннее ноги — шире шаг',360,715,37,teal,'Italic')
 }else{
 let x=[598,438,298]
 g.setLineDash([6,8]);path([[438,315],[438,691]],rust,2);g.setLineDash([])
 text('гнездо',438,290,32,rust,'Italic')
 for(let a=0;a<3;a++){
 let y=389+119*a,u=cl((t-[m[1],.5,m[2]][a])/3.2)
 path([[100,y],[x[a],y]],a===1?teal:rust,2);ant(100+(x[a]-100)*u,y,1,0,39*u)
 text(['ходули','обычный шаг','короткий шаг'][a],218,y-38,29,ink,'Italic')}
 }}
function page(i,t){
 const {p,title,ref,body,marks,frames}=scenes[i],d=frames/24
 text('ТАБЛ.  '+(i+1).toString().padStart(2,'0'),126,92,23,rust)
 text(title,360,182,52)
 if(!isNaN(+p)){
 let e=ease(t/d)
 g.save();g.beginPath();g.rect(57,207,606,505);g.clip()
 plate(+p,360,462,(i===7?440:464)+32*e,t)
 if(i===7||i===8){let a=ease((t-(marks[1]||2))/1.1);if(a>0){g.globalAlpha=a;circ(i===7?187:355,i===7?392:360,55,teal,2);circ(i===7?187:355,i===7?392:360,60,teal,1)}}
 if(i===9)for(let k=0;k<4;k++){let a=cl((t-4-.7*k)/5);if(a>0)ant(176+358*a,621-268*a,.47,-.64,100*a)}
 if(i===17){let a=ease((t-marks[1])/1.25);g.globalAlpha=a;for(let j=0;j<20;j++){let b=j*PI/10;path([[478+58*cos(b),285+58*sin(b)],[478+85*cos(b),285+85*sin(b)]],rust,1.4)}}
 g.restore()
 }else diagram(p,t,marks)
 rule(730)
 const ar={2:'يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ',5:'فَتَبَسَّمَ ضَاحِكًا مِنْ قَوْلِهَا',20:'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ'}
 if(ar[i])text(ar[i],360,809,42,teal,'Naskh')
 else text(['Сура «Ан-Намль»','Сулейман, мир ему','','Невольный вред','Слова муравьихи','','Благодарность','Два усика','Запах семьи','Путь к пище','Два маршрута','Сила следа','Один учит другого','Сигнал касанием','Как найти дом?','Длина шага','Место поиска','Солнце как компас','Жизнь в гнезде','Возвращение в долину','','Подпишись, тут интересно!'][i],360,806,36,teal,'Italic')
 let chunks=body.split(/(?<=[.?]) /),rows=[]
 g.font='36px Print'
 chunks.forEach((s,j)=>{for(let w of s.split(' ')){let last=rows.at(-1);if(!last||g.measureText(last.s+' '+w).width>593)rows.push({s:w,j});else last.s+=' '+w}})
 if(rows.length>6)throw Error(title)
 rows.forEach(({s,j},n)=>text(s,360,991+(n-(rows.length-1)/2)*47,36))
 rule(1153);text(ref,360,1208,29,rust,'Italic')
}
const still=C(),h=still.getContext('2d')
function frame(f){
 let i=scenes.findLastIndex(r=>r.start<=f),s=scenes[i],u=(f-s.start)/24
 g.drawImage(paper,0,0);page(i,u)
 if(i&&u<.54){g.save();g.globalAlpha=1-ease(u/.54);g.drawImage(still,0,0);g.restore()}
 if(f===s.start+s.frames-1)h.drawImage(canvas,0,0)
 text('@znlbdvabdullah',529,92,26,ink,'Italic')
 return canvas.data()
}
;(async()=>{let img=await loadImage('atlas.png');pics=Array.from({length:9},(_,i)=>cuts(img,i))
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+135))}
else for(let i=0;i<time;i++)if(!process.stdout.write(frame(i)))await new Promise(r=>process.stdout.once('drain',r))})()
