import numpy as np,onnxruntime as ort,parselmouth as pm,json
from parselmouth.praat import call
from scipy.io.wavfile import read,write
from scipy.signal import butter,sosfilt
fs=22050
opt=ort.SessionOptions();opt.intra_op_num_threads=4
speaker,conv=[ort.InferenceSession('/tmp/ov'+n+'.onnx',opt) for n in ('speaker','converter')]
def spec(x):
 a=np.lib.stride_tricks.sliding_window_view(np.pad(x,384,mode='reflect'),1024)[::256]
 return np.sqrt(abs(np.fft.rfft(a*np.hanning(1025)[:-1]))**2+1e-6).T.astype('f')[None]
def embed(x):
 return speaker.run(None,{'spec':spec(x)})[0]
def pitch(x):
 a=pm.Sound(x,fs).to_pitch(pitch_floor=65,pitch_ceiling=330).selected_array['frequency']
 return np.round(np.percentile(a[a>0],[10,50,90]))
r=sosfilt(butter(3,78,fs=fs,btype='high',output='sos'),read('/tmp/filip.wav')[1]/32768.)
x=read('base.wav')[1]/32768.
spans=[(int(a*fs),int((a+d)*fs)) for a,d,_ in json.load(open('sync.json'))]
src=np.mean([embed(x[a:b]) for a,b in spans],0)
target=embed(r)
rng=np.random.default_rng(42)
y=np.zeros_like(x)
for a,b in spans:
 z=x[a-3000:b+3000]
 m=call(pm.Sound(z,fs),'To Manipulation',.01,68,330)
 tier=call(m,'Extract pitch tier')
 for j in range(1,call(tier,'Get number of points')+1):
  t=call(tier,'Get time from index',j);f=call(tier,'Get value at index',j)
  call(tier,'Remove point',j);call(tier,'Add point',t,np.clip(108*(f/113)**.96,72,270))
 call([tier,m],'Replace pitch tier')
 h=spec(np.pad(call(m,'Get resynthesis (overlap-add)').values[0],(0,256)))
 n=h.shape[-1]
 v=conv.run(None,dict(spec=h,spec_lengths=np.array([n],dtype='int64'),g_src=src,g_tgt=target,noise=rng.standard_normal((1,192,n)).astype('f'),tau=np.array(.12,dtype='f')))[0][0,0,:len(z)]
 v*=np.minimum(1,np.minimum(np.arange(len(z)),np.arange(len(z))[::-1])/1800)
 y[a-3000:b+3000]=v*.104/np.std(v)
 print(round(a/fs,1),pitch(v),flush=True)
print('target, before, after',pitch(r),pitch(x),pitch(y),np.max(abs(y)))
write('converted.wav',fs,(np.tanh(y*1.25)*31500).astype('int16'))

import subprocess
subprocess.run(["ffmpeg","-y","-i","converted.wav","-af","rubberband=pitch=1.112:formant=preserved,apad","-t",str(len(x)/fs),"voice.wav"],check=True)
