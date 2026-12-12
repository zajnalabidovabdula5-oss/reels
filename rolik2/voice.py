import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ar=model('ar_JO-kareem')
ru=model('ru_RU-dmitri')
a=[np.zeros(11025)]; timing=[]
for i,line in enumerate(['لَا إِلَاهَ إِلَّا اللَّهُ','وَحْدَهُ لَا شَرِيكَ لَهُ','لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ','وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ','Тому, кто произнесёт эти слова сто раз за день,','запишется награда, как за освобождение десяти рабов.','Ему запишут сто добрых дел, и сотрут сто дурных.','И до самого вечера эти слова будут для него защитой от шайтана.','И лишь тот, кто сделает больше, сможет превзойти его.']):
 r=(ar if i<4 else ru).generate(line,speed=.74 if i<4 else .77)
 x=np.array(r.samples); assert r.sample_rate==22050
 x=x[np.where(abs(x)>.008)[0][0]:np.where(abs(x)>.008)[0][-1]+1]
 start=sum(map(len,a))/22050
 timing.append([start,len(x)/22050,line]);print(round(start,2),round(len(x)/22050,2),line)
 a.extend([x*.83/max(abs(x)),np.zeros(int(22050*(1.15 if i<4 else .55)))])
a.append(np.zeros(33075));json.dump(timing,open('sync.json','w'),ensure_ascii=False)
with wave.open('dry.wav','w') as w:
 w.setparams((1,2,22050,0,'NONE',''));w.writeframes((np.concatenate(a)*32000).astype('<i2').tobytes())
