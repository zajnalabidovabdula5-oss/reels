import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ru=model('ru_RU-irina')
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
for i,line in enumerate(lines):
 speed=[.9,.94,.91,.9,.93,.91,.92,.94,.91,.94,.87,.91][i]
 r=ru.generate(line,speed=speed)
 x=np.array(r.samples)
 idx=np.where(abs(x)>.006)[0]
 x=x[max(0,idx[0]-850):idx[-1]+1400]
 start=sum(map(len,a))/22050
 timing.append([start,len(x)/22050,line]);print(round(start,2),round(len(x)/22050,2))
 gap=[.75,.95,.6,.54,.85,.66,.83,.63,1,.85,.94,1.55][i]
 a.extend([x*min(.86/max(abs(x)),.103/np.std(x)),np.zeros(round(22050*gap))])
json.dump(timing,open('sync.json','w'),ensure_ascii=False)
with wave.open('voice.wav','w') as w:
 w.setparams((1,2,22050,0,'NONE',''));w.writeframes((np.concatenate(a)*32000).astype('<i2').tobytes())
