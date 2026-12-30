const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('600.ttf','Mont')
const c=createCanvas(720,1280),g=c.getContext('2d')
let total=0
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{
 const [d,tag,title,h,body]=l.split('|'),start=total;total+=+d
 return {start,d:+d,tag,title,h,body:body.replaceAll('*','')}
})
const shots=[[4,1,1.04,.5,.443],[0,1.04,1.31,.53,.425],[1,1.09,1,.5,.426],[2,1.02,1.39,.58,.35],[1,1.16,1.77,.747,.43],[3,1.18,1.01],[4,1.03,1,.5,.443]]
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
 if(i===6){g.save();g.strokeStyle=gold;g.lineWidth=2.5;g.beginPath();g.ellipse(left+.8*size,top+.806*size,.107*size,.087*size,.24,-1.7,-1.7+6.283*smooth((time-start-.6)/1.2));g.stroke();g.restore()}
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
 g.globalAlpha=(i?smooth(u/.52):1)*(i===6?1:smooth((d-u)/.39))
 overlay(i);g.globalAlpha=1
 text('@znlbdvabdullah',57,'22px Mont',white,560)
 g.fillStyle='#635837';g.fillRect(165,1118,390,2);g.fillStyle=gold;g.fillRect(165,1118,390*t/total,2)
 return c.data()
}
;(async()=>{
 const images=await Promise.all([loadImage("calendula.png"),loadImage("../rolik21/product.png")])
 pics=Array.from({length:4},(_,n)=>{
  let p=createCanvas(620,620);p.getContext('2d').drawImage(images[n>>2],n%2*627+3,((n>>1)%2)*627+3,620,620,0,0,620,620);return p
 })
 pics.push(images[1])
 const times=process.argv[2]?scenes.map(s=>s.start+3):Array.from({length:total*30},(_,f)=>f/30)
 for(let t of times)if(!process.stdout.write(frame(t)))await new Promise(r=>process.stdout.once('drain',r))
})()
