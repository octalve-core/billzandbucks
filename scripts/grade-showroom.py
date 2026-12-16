import math,re,statistics,subprocess,sys,tempfile,pathlib
source,output=sys.argv[1:3]
with tempfile.TemporaryDirectory() as tmp:
    stats=pathlib.Path(tmp)/'stats.txt'
    subprocess.run(['ffmpeg','-v','error','-i',source,'-vf',f'fps=4,signalstats,metadata=print:file={stats}','-an','-f','null','-'],check=True)
    samples=[float(s) for s in re.findall(r'lavfi.signalstats.YAVG=([\d.]+)',stats.read_text())]
    target=statistics.median(samples)
    def offset(i):
        weights=[math.exp(-0.5*(j/2)**2) for j in range(-4,5)]
        avg=sum(samples[min(max(i+j,0),len(samples)-1)]*w for j,w in zip(range(-4,5),weights))/sum(weights)
        return max(-.085,min(.125,(target-avg)*.70/255))
    offsets=[offset(i) for i in range(len(samples))]
    commands=pathlib.Path(tmp)/'grade.txt'
    commands.write_text('\n'.join(f'{i/4:.3f}-{(i+1)/4:.3f} [expr] eq brightness {v:.6f}+({offsets[min(i+1,len(offsets)-1)]-v:.6f})*TI;' for i,v in enumerate(offsets)))
    subprocess.run(['ffmpeg','-v','error','-y','-i',source,'-vf',f'sendcmd=f={commands},eq=brightness={offsets[0]:.6f}:eval=frame','-an','-c:v','libx264','-preset','medium','-crf','23','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart',output],check=True)
    print(f'Input mean luminance {min(samples):.1f}–{max(samples):.1f}; target {target:.1f}')
