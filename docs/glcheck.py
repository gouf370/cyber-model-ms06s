# Offline GLES 3 shader compiler check. Does not launch a browser or network service.
from ctypes import *
from pathlib import Path
import re
L=CDLL('libEGL.so.1')
Int=c_int
P=c_void_p
S=c_char_p
U=c_uint
L.eglGetProcAddress.restype=P
def proc(name,result,*args):
 ptr=L.eglGetProcAddress(name.encode())
 if not ptr: raise Exception(name)
 return CFUNCTYPE(result,*args)(ptr)
d=proc('eglGetPlatformDisplay',P,Int,P,P)(0x31DD,None,None)
assert d
assert proc('eglInitialize',U,P,P,P)(d,None,None)
assert proc('eglBindAPI',U,Int)(0x30A0)
attr=(Int*5)(0x3033,1,0x3040,0x40,0x3038)
cfg=P()
num=Int()
assert proc('eglChooseConfig',U,P,P,P,Int,P)(d,attr,byref(cfg),1,byref(num)) and num.value
ctx=proc('eglCreateContext',P,P,P,P,P)(d,cfg,None,(Int*3)(0x3098,3,0x3038))
assert ctx
assert proc('eglMakeCurrent',U,P,P,P,P)(d,None,None,ctx)
print(proc('glGetString',S,Int)(0x1F02))
def shader(stage,source):
 sh=proc('glCreateShader',U,U)(stage)
 proc('glShaderSource',None,U,Int,P,P)(sh,1,byref(S(source.encode())),None)
 proc('glCompileShader',None,U)(sh)
 ok=Int()
 proc('glGetShaderiv',None,U,Int,P)(sh,0x8B81,byref(ok))
 if not ok.value:
  s=create_string_buffer(3000)
  proc('glGetShaderInfoLog',None,U,Int,P,P)(sh,len(s),None,s)
  raise ValueError(s.value)
 return sh
def test(a,b):
 common='#version 300 es\nprecision highp float;\nprecision highp int;\n'
 vert=common+'#define varying out\nin vec3 position,normal; in vec2 uv; uniform mat3 normalMatrix; uniform mat4 modelViewMatrix,projectionMatrix;\n'
 frag=common+'#define varying in\n#define texture2D texture\n#define gl_FragColor pc_fragColor\nout highp vec4 pc_fragColor;\n'
 pr=proc('glCreateProgram',U)()
 for st,src in [(0x8B31,vert+a),(0x8B30,frag+b)]:
  proc('glAttachShader',None,U,U)(pr,shader(st,src))
 proc('glLinkProgram',None,U)(pr)
 ok=Int()
 proc('glGetProgramiv',None,U,Int,P)(pr,0x8B82,byref(ok))
 assert ok.value
 print('linked')
 return pr
src=Path('src/renderer.js').read_text()
code=lambda name: re.search('const '+name+'=`(.*?)`',src,re.S)[1]
material=test(code('vert'),code('frag'))
composite=test(re.search("vertexShader:'(.*?)'",src)[1],code('screen'))

