import sys,json,base64,io
sys.path.insert(0,'.audio-tools')
import soundfile as sf,numpy as np
from pathlib import Path
clips={}
for f in ['speech','maya-audio','clear-voice']:
 text=Path(f+'.js').read_text(encoding='utf8')
 clips.update(json.loads(text[text.index('{'):text.rindex('}')+1]))
x,sr=sf.read(io.BytesIO(base64.b64decode(clips['బాగా ఉన్నాను'])))
sf.write('.audio-tools/check.wav',np.r_[np.zeros(5000),x,np.zeros(64000)],sr)
