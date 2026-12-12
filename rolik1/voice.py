import sherpa_onnx as s,numpy as np,wave,glob
p=glob.glob('/tmp/vits-piper-ru_RU-ruslan-medium')[0]
v=s.OfflineTtsVitsModelConfig(model=glob.glob(p+'/*.onnx')[0],tokens=p+'/tokens.txt',data_dir=p+'/espeak-ng-data')
tts=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=v,num_threads=2)))
a=[]
for line in ['Почему на ветру олива вдруг становится серебряной?', 'Рассмотрим один лист. Сверху он тёмно-зелёный и гладкий.', 'А если его перевернуть? Снизу он почти белый.', 'Под микроскопом видны крошечные волоски. Каждый похож на зонтик.', 'Они плотно прилегают друг к другу и рассеивают солнечный свет.', 'Поэтому нижняя сторона кажется серебристой.', 'Ветер поворачивает тысячи листьев. И вот уже вся роща мерцает.']:
 r=tts.generate(line,speed=.88); f=r.sample_rate
 print(round(len(r.samples)/f,2),line,flush=True)
 a.extend([np.array(r.samples),np.zeros(int(.5*f))])
with wave.open('voice.wav','w') as w:
 w.setparams((1,2,f,0,'NONE',''));w.writeframes((np.clip(np.concatenate(a),-1,1)*30000).astype('<i2').tobytes())
