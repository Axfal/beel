import sys, os, math, base64
sys.path.insert(0, os.path.abspath('.asset-tools'))
import numpy as np
from PIL import Image
import imageio_ffmpeg
os.makedirs('public',exist_ok=True)
w,h=960,540
y,x=np.mgrid[0:h,0:w].astype(float)
x/=w;y/=h
def frame(t):
    phase=t*2*math.pi
    glow=np.exp(-((x-.77-.025*math.sin(phase))**2/.11+(y-.48-.03*math.cos(phase))**2/.16))
    waves=(np.sin(32*x+8*y+2*math.sin(phase)+4*np.sin(5*y-phase))*.5+.5)**18
    mask=np.exp(-((x-.75)**2/.19+(y-.45)**2/.2))
    fine=(np.sin(80*x+14*y-phase)*.5+.5)**35
    arr=np.zeros((h,w,3));arr[:]=[5,12,8]
    arr+=glow[:,:,None]*np.array([12,27,8])
    arr+=waves[:,:,None]*mask[:,:,None]*np.array([21,40,7])
    arr+=fine[:,:,None]*mask[:,:,None]*np.array([6,12,4])
    return np.clip(arr,0,255).astype('uint8')
Image.fromarray(frame(0)).save('public/hero-poster.webp',quality=88)
writer=imageio_ffmpeg.write_frames('public/hero-motion.mp4',(w,h),fps=24,codec='libx264',quality=7,pix_fmt_out='yuv420p',output_params=['-movflags','+faststart'])
writer.send(None)
for i in range(192):writer.send(frame(i/192))
writer.close()
with open('public/beel-original.jpeg','rb') as f:data=base64.b64encode(f.read()).decode()
with open('public/favicon.svg','w') as f:f.write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><clipPath id="circle"><circle cx="50" cy="50" r="50"/></clipPath></defs><image x="-7.5" y="-7.5" width="115" height="115" clip-path="url(#circle)" href="data:image/jpeg;base64,'+data+'"/></svg>')
print('Original hero video, poster, and supplied-logo favicon created.')
