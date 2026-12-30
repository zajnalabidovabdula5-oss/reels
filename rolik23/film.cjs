const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('600.ttf','Mont')
const c=createCanvas(720,1280),g=c.getContext('2d')
let total=0
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{
 const [d,tag,title,h,body]=l.split('|'),start=total;total+=+d
 return {start,d:+d,tag,title,h,body:body.replaceAll('*','')}
})
const shots=[[6,2.38,2.14,.606,.663],[5,1.58,1.21,.35,.25],[4,1.04,1.44],[4,1.6,1.8],[6,2.95,2.38,.608,.699],[6,1.035,1,.5,.443]]
const smooth=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x))
const gold='#f5d394',white='#fffaee'
const shade=g.createLinearGradient(0,0,0,1280)
for(let [p,a] of [[0,1],[.18,1],[.208,1],[.263,.045],[.48,0],[.62,0],[.71,1],[.75,1],[1,1]])shade.addColorStop(p,'rgba(12,21,15,'+a+')')
function text(s,y,font,color=white,x=360,w=635){
 g.font=font;g.fillStyle=color;g.textAlign='center';g.fillText(s,x,y,w)
}
function overlay(i){
 const {tag,title,h,body}=scenes[i]
 text(tag,122,'22px Mont',gold)
 text(title,h.trim()?188:211,'54px "Noto Serif"')
 if(h.trim())text(h,241,'43px "Noto Serif"',gold)
 const lines=[''];g.font='30px Mont'
 for(let w of body.split(' ')){
  let s=(lines.at(-1)+' '+w).trim()
  if(g.measureText(s).width>604)lines.push(w);else lines[lines.length-1]=s
 }
 lines.forEach((s,j)=>text(s,1004+(j-(lines.length-1)/2)*41,'30px Mont',white))
 text('БАД. Не является лекарственным средством.',1160,'22px Mont',gold)
}
let pics
function shot(i,time){
 let [n,a,b,x=.5,y=.5]=shots[i],{start,d}=scenes[i]
 const k=smooth((time-start+.5)/(d+1)),size=728*(a+(b-a)*k)
 const left=Math.max(719-size,Math.min(-1,360-x*size)),top=Math.max(912-size,Math.min(265,580-y*size))
 g.drawImage(pics[n],left,top,size,size)
 if(i===0)pour(time,left,top,size);if(i===3)light(time-start)
}
function frame(t){
 const i=scenes.findLastIndex(s=>s.start<=t),{start,d}=scenes[i],u=t-start
 g.fillStyle='#0c150f';g.fillRect(0,0,720,1280)
 shot(i,t)
 if(i&&u<.72){g.globalAlpha=1-smooth(u/.72);shot(i-1,t);g.globalAlpha=1}
 g.fillStyle=shade;g.fillRect(0,0,720,1280)
 for(let j=1;j<=27;j++){
  g.globalAlpha=.16+.15*Math.sin(j+t*1.6)
  g.fillStyle=gold;g.beginPath();g.arc((j*193+18*Math.sin(t*.55+j))%720,860-(j*73+t*(6+j%9))%550,j%3+.45,0,7);g.fill()
 }
 g.globalAlpha=(i?smooth(u/.52):1)*(i===5?1:smooth((d-u)/.39))
 overlay(i);g.globalAlpha=1
 text('@znlbdvabdullah',57,'22px Mont',white,560)
 g.fillStyle='#635837';g.fillRect(165,1118,390,2);g.fillStyle=gold;g.fillRect(165,1118,390*t/total,2)
 return c.data()
}
;(async()=>{
 const images=await Promise.all(['a.png','b.png','product.png'].map(f=>loadImage('../rolik21/'+f)))
 pics=Array.from({length:6},(_,n)=>{
  let p=createCanvas(620,620);p.getContext('2d').drawImage(images[n>>2],n%2*627+3,((n>>1)%2)*627+3,620,620,0,0,620,620);return p
 })
 pics.push(images[2])
 const times=process.argv[2]?scenes.map(s=>s.start+3):Array.from({length:total*30},(_,f)=>f/30)
 for(let t of times)if(!process.stdout.write(frame(t)))await new Promise(r=>process.stdout.once('drain',r))
})()
function pour(t,l,top,s){
 const x=l+s*.6,y=top+s*.628-9*smooth(t/3.9),fall=smooth((t-3.52)/.38),start=238+fall*(y-238)
 const rise=9*smooth(t/3.9);g.fillStyle="#321605bc";g.beginPath();g.ellipse(l+.604*s,y+3,.111*s,6+rise*.66,0,0,7);g.fill()
 g.save()
 if(t<3.90){
 const w=14*(1-.45*fall),paint=g.createLinearGradient(x-w,0,x+w,0)
 ;['#ffe9a4','#ad530d','#4c1c06','#702801','#c46616','#ffca68'].forEach((col,j)=>paint.addColorStop([0,.09,.38,.72,.92,1][j],col))
 g.beginPath()
 for(let sign of [-1,1]) for(let j=0;j<=60;j++){
  const a=sign<0?j/60:1-j/60
  g.lineTo(x+Math.sin(a*19-17*t)*1.25+sign*w*(1.16-.24*a+.05*Math.sin(32*a-25*t)),start+(y-start)*a)
 }
 g.fillStyle=paint;g.fill()
 }
 for(let j=0;j<4;j++){
  const u=(t*1.6+j/4)%1
  g.strokeStyle='rgba(255,198,103,'+(.78*(1-u)*(1-smooth((t-3.9)/.65)))+')'
  g.lineWidth=1.6;g.beginPath();g.ellipse(x,y+3,10+u*115,2+u*8,0,0,7);g.stroke()
 }
 g.restore()
}
function light(t){
 g.save();g.fillStyle='rgba(9,17,11,.94)';g.fillRect(0,245,720,690)
 for(let j=0;j<2;j++){
 const y=460+240*j,w=j?254:52
 const fill=g.createLinearGradient(360-w/2,0,360+w/2,0)
 fill.addColorStop(0,'#fdb957');fill.addColorStop(.1,j?'#8a3508':'#d27922');fill.addColorStop(.85,j?'#401803':'#ae5e18');fill.addColorStop(1,'#e58e32')
 g.fillStyle=fill;g.beginPath();g.roundRect(360-w/2,y-64,w,128,12);g.fill()
 for(let k=-2;k<=2;k++){
 const p=g.createLinearGradient(65,0,655,0)
 p.addColorStop(0,'#ffecac');p.addColorStop((295-w/2)/590,'#ffecac');p.addColorStop((295+w/2)/590,j?'#ffcd6726':'#ffce78ba')
 g.fillStyle=p;g.fillRect(65,y+k*15,590,2)
 const x=65+((t*155+110*k+590)%590)
 g.globalAlpha=Math.exp(-.008*Math.max(0,Math.min(w,x-360+w/2)))
 g.fillStyle=white;g.beginPath();g.arc(x,y+k*15,3,0,7);g.fill();g.globalAlpha=1
 }
 text(j?'В стакане':'В тонкой струе',y-89,'26px Mont')
 }
 text('Схема прохождения света',831,'20px Mont',gold);g.restore()
}
