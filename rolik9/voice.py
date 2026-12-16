import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ru=model('ru_RU-ruslan')
import re
from pathlib import Path
fs=22050
all_audio=[]
sync=[]
for i,row in enumerate(Path('story.txt').read_text().splitlines()):
 text=row.split('|')[-1]
 a=[np.zeros(round(fs*.54))]
 chunks=re.split('(?<=[.?]) ',text.replace('«','').replace('»',''))
 marks=[]
 for j,sentence in enumerate(chunks):
  marks.append(round(sum(map(len,a))/fs,3))
  x=np.array(ru.generate(sentence,speed=.845 if i in (1,12) else .90).samples)
  ids=np.where(abs(x)>.004)[0]
  x=x[max(0,ids[0]-980):ids[-1]+1600]
  a.append(x*min(.84/max(abs(x)),.11/np.std(x)))
  a.append(np.zeros(round(fs*(.52 if j<len(chunks)-1 else (1.9 if i==12 else 1.08)))))
 frames=int(np.ceil(sum(map(len,a))*24/fs))
 size=round((sum(z[0] for z in sync)+frames)*fs/24)-sum(map(len,all_audio))
 all_audio.append(np.pad(np.concatenate(a),(0,size-sum(map(len,a)))))
 sync.append([frames,marks])
print(sum(z[0] for z in sync)/24)
Path('sync.json').write_text(json.dumps(sync))
with wave.open('/tmp/spider.wav','w') as w:
 w.setparams((1,2,fs,0,'NONE',''));w.writeframes((np.concatenate(all_audio)*31900).astype('<i2').tobytes())
