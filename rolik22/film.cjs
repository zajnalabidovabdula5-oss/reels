const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
GlobalFonts.registerFromPath('600.ttf','Mont')
const c=createCanvas(720,1280),g=c.getContext('2d')
let total=0
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{
 const [d,tag,title,h,body]=l.split('|'),start=total;total+=+d
 return {start,d:+d,tag,title,h,body:body.replaceAll('*','')}
})
const shots=[[6,1,1.04,.5,.443],[4,1.04,1.58],[4,1.9,1.55],[5,1.8,1.3],[6,1.04,1,.5,.443]]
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
 if(i===2||i===3) particles(i,time-start)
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
 g.globalAlpha=(i?smooth(u/.52):1)*(i===4?1:smooth((d-u)/.39))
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
function particles(i,t){
 g.save()
 g.fillStyle='rgba(6,17,14,.86)';g.fillRect(0,245,720,670)
 function orb(x,y,r,orange){
  const light=g.createRadialGradient(x-r*.36,y-r*.47,1,x,y,r)
  ;['#fffbd9',orange?'#ffc565':'#bad695',orange?'#a14310':'#265645','#101b14',orange?'#ffcd81':'#a0c9a5'].forEach((col,j)=>light.addColorStop([0,.18,.55,.88,1][j],col))
  g.fillStyle=light;g.beginPath();g.arc(x,y,r,0,7);g.fill()
 }
 const pts=[]
 for(let j=0;j<90;j++){
  const h=1-2*(j+.5)/90,a=j*2.4+t*.44,r=Math.sqrt(1-h*h),z=r*Math.cos(a)
  pts.push([360+158*r*Math.sin(a),570+156*h,21+6*z,z])
 }
 pts.sort((a,b)=>a[3]-b[3]).forEach(([x,y,r])=>orb(x,y,r,false))
 for(let j=0;j<19;j++){
  let a=j*2.4+t*.36,r=294+50*Math.cos(j+t)-(i===2?85*smooth(t/6):0)
  orb(360+r*Math.sin(a),570+r*.8*Math.cos(a),8+j%5*2,true)
 }
 text('Условная модель',840,'21px Mont',gold)
 g.restore()
}
