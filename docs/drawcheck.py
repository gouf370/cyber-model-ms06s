"""Run the actual material and compositor GLSL on offscreen OpenGL ES 3.
The inputs are the static meshes from docs/glfixture.mjs, not a browser session.
Only numerical render checks and a JSON report are produced.
"""
from glcheck import *
from functools import lru_cache
import numpy as np
import json
F=c_float
B=c_ubyte
def gl(name,*types):
    return proc('gl'+name,None,*types)
def make(kind):
    obj=U()
    gl('Gen'+kind,Int,P)(1,byref(obj))
    return obj.value
def error(label):
    e=proc('glGetError',U)()
    assert e==0,(label,hex(e))
def fbo(w,h):
    fid=make('Framebuffers')
    gl('BindFramebuffer',U,U)(0x8D40,fid)
    ids=[]
    for attachment,internal,form,typ in [(0x8CE0,0x8058,0x1908,0x1401),(0x8D00,0x81A6,0x1902,0x1405)]:
        tex=make('Textures')
        gl('BindTexture',U,U)(0x0DE1,tex)
        for target,value in [(0x2801,0x2600),(0x2800,0x2600),(0x2802,0x812F),(0x2803,0x812F)]:
            gl('TexParameteri',U,U,Int)(0x0DE1,target,value)
        gl('TexImage2D',U,Int,Int,Int,Int,Int,U,U,P)(0x0DE1,0,internal,w,h,0,form,typ,None)
        gl('FramebufferTexture2D',U,U,U,U,Int)(0x8D40,attachment,0x0DE1,tex,0)
        ids.append(tex)
    assert proc('glCheckFramebufferStatus',U,U)(0x8D40)==0x8CD5
    return fid,ids
@lru_cache(None)
def loc(pr,name):
    n=proc('glGetUniformLocation',Int,U,S)(pr,name.encode())
    assert n>=0,name
    return n
def attr(pr,name,pos,d=3):
    n=proc('glGetAttribLocation',Int,U,S)(pr,name.encode())
    assert n>=0
    gl('VertexAttribPointer',U,Int,U,B,Int,P)(n,d,0x1406,0,0,P(pos))
    gl('EnableVertexAttribArray',U)(n)
def mat4(pr,name,e):
    gl('UniformMatrix4fv',Int,Int,B,P)(loc(pr,name),1,0,(F*16)(*e))
def put(pr,key,v):
    gl('Uniform1f',Int,F)(loc(pr,key),v)
def start(fid,w,h,pr):
    gl('BindFramebuffer',U,U)(0x8D40,fid)
    gl('Viewport',Int,Int,Int,Int)(0,0,w,h)
    gl('DepthMask',B)(1)
    gl('Clear',U)(0x4000|0x100)
    gl('UseProgram',U)(pr)
def render(item):
    root=Path('artifacts/gles')/item
    data=json.loads(root.with_suffix('.json').read_text())
    w,h=data['w'],data['h']
    src=root.with_suffix('.bin').read_bytes()
    N=1024
    light,lt=fbo(N,N)
    color,ct=fbo(w,h)
    screen,st=fbo(w,h)
    quad=np.array([-1,-1,0,1,-1,0,-1,1,0,1,1,0,0,0,1,0,0,1,1,1],dtype=np.float32)
    mesh=make('Buffers')
    buf=src+quad.tobytes()
    gl('BindBuffer',U,U)(0x8892,mesh)
    gl('BufferData',U,c_ssize_t,P,U)(0x8892,len(buf),S(buf),0x88E4)
    gl('BindBuffer',U,U)(0x8893,mesh)
    error('geometry')
    def pass3d(passname,decals=False):
        shadow=passname=='light'
        start(light if shadow else color,N if shadow else w,N if shadow else h,material)
        gl('Enable',U)(0x0B71)
        gl('DepthFunc',U)(0x0203)
        gl('Disable',U)(0x0BE2)
        mat4(material,'projectionMatrix',data[passname])
        for row in sorted(data['batch'],key=lambda s:s['clear']):
            if row['layer'] and not decals: continue
            if row['clear']:
                if shadow:continue
                gl('DepthMask',B)(0)
                gl('Enable',U)(0x0BE2)
                gl('BlendFuncSeparate',U,U,U,U)(0x0302,0x0303,1,0x0303)
            mat4(material,'modelViewMatrix',row[passname])
            gl('UniformMatrix3fv',Int,Int,B,P)(loc(material,'normalMatrix'),1,0,(F*9)(*row['normal']))
            gl('Uniform3f',Int,F,F,F)(loc(material,'albedo'),*row['albedo'])
            for k,v in row['params'].items():put(material,k,v)
            attr(material,'position',row['vertices'])
            attr(material,'normal',row['normals'])
            gl('DrawElements',U,Int,U,P)(4,row['count'],0x1405,P(row['indices']))
        error(passname)
    def finish():
        start(screen,w,h,composite)
        gl('Disable',U)(0x0B71)
        gl('Disable',U)(0x0BE2)
        for i,(name,t) in enumerate([('rgb',ct[0]),('dep',ct[1]),('keyMap',lt[1])]):
            gl('ActiveTexture',U)(0x84C0+i)
            gl('BindTexture',U,U)(0x0DE1,t)
            gl('Uniform1i',Int,Int)(loc(composite,name),i)
        mat4(composite,'reproject',data['reproject'])
        gl('Uniform2f',Int,F,F)(loc(composite,'px'),1/w,1/h)
        gl('Uniform2f',Int,F,F)(loc(composite,'aa'),0,0)
        put(composite,'soft',1/N)
        put(composite,'lightSize',N*2000/data['span'])
        put(composite,'zScale',h*2000/data['height'])
        attr(composite,'position',len(src))
        attr(composite,'uv',len(src)+48,2)
        gl('DrawArrays',U,Int,Int)(5,0,4)
        out=np.zeros((h,w,4),dtype=np.uint8)
        gl('ReadPixels',Int,Int,Int,Int,U,U,P)(0,0,w,h,0x1908,0x1401,out.ctypes.data)
        error('screen')
        return out[::-1].copy().astype(np.int16)
    pass3d('light')
    frames=[]
    for on in [True,False]:
        pass3d('camera',on)
        frames.append(finish())
    cpu=np.frombuffer(root.with_suffix('.cpu').read_bytes(),np.uint8).reshape(2,h,w,4).astype(np.int16)
    a,b=frames[0][:,:,3]>0,cpu[0,:,:,3]>0
    score=float((a&b).sum()/(a|b).sum())
    change=lambda f: int((np.abs(f[0][:,:,:3]-f[1][:,:,:3]).sum(axis=2)>45).sum())
    result=dict(alphaMaskIoU=round(score,5),gpuChanged=change(frames),cpuChanged=change(cpu))
    print(item,result)
    assert score>.961
    if item=='reverse':assert result['gpuChanged']==result['cpuChanged']==0
    else:
        assert result['cpuChanged']>75
        assert .66<result['gpuChanged']/result['cpuChanged']<1.34
    return result
results={name:render(name) for name in ['shield','reverse','shoulder','full']}
Path('artifacts/gles.json').write_text(json.dumps(results,indent=2)+'\n')
