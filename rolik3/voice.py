import sherpa_onnx as s,numpy as np,wave,glob,json
def model(lang):
 p=glob.glob('/tmp/vits-piper-'+lang+'-medium')[0]
 v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
 return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
ru=model('ru_RU-dmitri')
a=[np.zeros(11025)]; timing=[]
for line in [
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
'И олива снова зазеленеет.']:
 r=ru.generate(line,speed=.8)
 x=np.array(r.samples)
 x=x[np.where(abs(x)>.008)[0][0]:np.where(abs(x)>.008)[0][-1]+1]
 start=sum(map(len,a))/22050
 timing.append([start,len(x)/22050,line]);print(round(start,2),round(len(x)/22050,2))
 a.extend([x*.83/max(abs(x)),np.zeros(19845)])
a.append(np.zeros(43000));json.dump(timing,open('sync.json','w'),ensure_ascii=False)
with wave.open('voice.wav','w') as w:
 w.setparams((1,2,22050,0,'NONE',''));w.writeframes((np.concatenate(a)*32000).astype('<i2').tobytes())
