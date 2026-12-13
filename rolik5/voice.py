import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ru=model('ru_RU-ruslan')
a=[np.zeros(11025)]; timing=[]
lines=[s.strip().replace("|"," ") for s in open("lines.txt")]
for i,line in enumerate(lines):
 speed=.92
 r=ru.generate(line,speed=speed)
 x=np.array(r.samples)
 idx=np.where(abs(x)>.006)[0]
 x=x[max(0,idx[0]-850):idx[-1]+1400]
 start=sum(map(len,a))/22050
 timing.append([start,len(x)/22050,line]);print(round(start,2),round(len(x)/22050,2))
 gap=1.55 if i==len(lines)-1 else (.84 if line.endswith("?") else .52)
 a.extend([x*min(.86/max(abs(x)),.103/np.std(x)),np.zeros(round(22050*gap))])
json.dump(timing,open('sync.json','w'),ensure_ascii=False)
with wave.open('base.wav','w') as w:
 w.setparams((1,2,22050,0,'NONE',''));w.writeframes((np.concatenate(a)*32000).astype('<i2').tobytes())
