import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ru=model('ru_RU-denis')
a=[np.zeros(11025)]; timing=[]
lines=[
'Оливковое дерево может жить сотни лет.',
'А начинается его жизнь с крошечного ростка.',
'Даже зимой олива остаётся зелёной.',
'Но стоит подуть ветру, и крона серебрится.',
'Так отражает свет нижняя сторона листьев.',
'Весной на ветвях раскрываются маленькие белые цветки.',
'У каждого цветка всего четыре лепестка.',
'Из некоторых цветков завязываются плоды.',
'Сначала они зелёные. Созревая, многие темнеют до фиолетового.',
'Даже если старый ствол погибнет, у его основания могут появиться новые побеги.',
'И олива снова зазеленеет.','Подпишись. Тут интересно!']
import parselmouth as pm
from parselmouth.praat import call
for i,line in enumerate(lines):
 speed=[.87,.91,.89,.86,.92,.89,.87,.91,.88,.89,.81,.85][i]
 r=ru.generate(line,speed=speed)
 x=np.array(r.samples)
 idx=np.where(abs(x)>.006)[0]
 x=x[max(0,idx[0]-850):idx[-1]+1400]
 snd=pm.Sound(x,22050)
 m=call(snd,'To Manipulation',.01,70,315)
 tier=call(m,'Extract pitch tier')
 duration=snd.duration
 for j in range(1,call(tier,'Get number of points')+1):
  time=call(tier,'Get time from index',j)
  hz=call(tier,'Get value at index',j)
  pos=time/duration
  focus=[.72,.69,.32,.78,.26,.56,.67,.8,.39,.78,.51,.59][i]
  semis=-.7+1.25*np.exp(-((pos-focus)/.15)**2)-.85*max(0,(pos-.82)/.18)
  call(tier,'Remove point',j)
  call(tier,'Add point',time,hz*2**(semis/12))
 call([tier,m],'Replace pitch tier')
 x=call(m,'Get resynthesis (overlap-add)').values[0]
 start=sum(map(len,a))/22050
 timing.append([start,len(x)/22050,line]);print(round(start,2),round(len(x)/22050,2))
 gap=[.75,.95,.6,.54,.85,.66,.83,.63,1,.85,.94,1.55][i]
 a.extend([x*min(.86/max(abs(x)),.126/np.std(x)),np.zeros(round(22050*gap))])
json.dump(timing,open('sync.json','w'),ensure_ascii=False)
with wave.open('voice.wav','w') as w:
 w.setparams((1,2,22050,0,'NONE',''));w.writeframes((np.concatenate(a)*32000).astype('<i2').tobytes())
