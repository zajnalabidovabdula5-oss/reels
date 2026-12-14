import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ru=model('ru_RU-ruslan')
import re,subprocess
from pathlib import Path
fs=22050
times=[0,7,16,24,33,43,52,63,73,83,93,102,111,122,132,144,157,167,174,178]
voice=np.zeros(fs*178)
script=[]
texts=[row.split('|')[1] for row in Path('story.txt').read_text().splitlines()]
texts[0]+=' Она рисует путь танцем.'
texts[3]='Что значит «внушил»? '+texts[3]
texts[15]+=' Больной выздоровел.'
texts[0]='Пчела нашла цветы. Как показать другим дорогу в темноте? Танцем!'
texts[2]='Где устроить дом? '+texts[2]
texts[8]='Танец на сотах. '+texts[8]
texts[9]='Солнце как компас. '+texts[9]
texts[14]='Откуда столько красок? '+texts[14]
texts[15]=texts[15].replace('Объясняя слова об исцелении, Ибн Касир приводит хадис.', 'Ибн Касир приводит хадис об исцелении.')
texts[16]='Такая маленькая пчела! '+texts[16]
texts[17]='В конце аята сказано. '+texts[17]
texts.append('Подпишись. Тут интересно!')
def stamp(t):
 return '%02d:%02d'%(t//60,t%60)
for i,sentence in enumerate(texts):
 a,b=times[i:i+2]
 script.append(f'{stamp(a)} – {stamp(b)}\n{sentence}')
 s=sentence.replace('120°','сто двадцать градусов').replace('200','двести').replace('«','').replace('»','')
 parts=[]
 for phrase in re.split(r'(?<=[.?]) ',s):
  x=np.array(ru.generate(phrase,speed=.92).samples)
  ids=np.where(abs(x)>.004)[0]
  x=x[max(0,ids[0]-850):ids[-1]+1500]
  x=x*min(.86/max(abs(x)),.105/np.std(x))
  if parts: parts.append(np.zeros(round(fs*(.46 if i in (0,15) else .31))))
  parts.append(x)
 x=np.concatenate(parts)
 target=b-a-1.08
 speed=max(.9,len(x)/fs/target)
 raw=subprocess.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(fs),'-i','pipe:0','-af','atempo='+str(speed),'-f','f32le','pipe:1'],input=x.astype('<f4').tobytes())
 y=np.frombuffer(raw,'<f4')
 start=int((a+.35)*fs)
 voice[start:start+len(y)]=y
 print(i+1,round(speed,2),round(b-(start+len(y))/fs,2))
Path('guide.txt').write_text('\n\n'.join(script)+'\n')
with wave.open('/tmp/bee-guide.wav','w') as w:
 w.setparams((1,2,fs,0,'NONE',''))
 w.writeframes((voice.clip(-1,1)*31700).astype('<i2').tobytes())
