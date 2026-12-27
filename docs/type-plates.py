"""Bake the outlines of the words we can read. Only the markings, no font files."""
from pathlib import Path
import json
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
from fontTools.pens.boundsPen import BoundsPen
from subprocess import check_output
root=Path(__file__).resolve().parents[1]
class Outlines(BasePen):
    def __init__(self,gs,steps):
        super().__init__(gs)
        self.curves=[]
        self.n=steps
    def _moveTo(self,p):
        self.curves.append([p])
    def _lineTo(self,p):
        self.curves[-1].append(p)
    def _qCurveToOne(self,p,q):
        a=self._getCurrentPoint()
        for j in range(1,self.n+1):
            t=j/self.n
            self._lineTo(tuple((1-t)**2*x+2*t*(1-t)*y+t*t*z for x,y,z in zip(a,p,q)))
    def _curveToOne(self,p,q,r):
        a=self._getCurrentPoint()
        for j in range(1,self.n+1):
            t=j/self.n
            self._lineTo(tuple((1-t)**3*x+3*t*(1-t)**2*y+3*t*t*(1-t)*z+t**3*w for x,y,z,w in zip(a,p,q,r)))
def area(c):
    return sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(c,c[1:]+c[:1]))/2
def glyphs(face,words,steps,tracking=0):
    font=TTFont(check_output(['fc-match',face,'-f','%{file}']).decode())
    gs=font.getGlyphSet()
    for word in words:
        data=[]
        off=0
        for c in word:
            glyph=gs[font.getBestCmap()[ord(c)]]
            pen=Outlines(gs,steps)
            glyph.draw(pen)
            if pen.curves:
                lines=sorted(pen.curves,key=lambda c:-abs(area(c)))
                data.append([[(x+off,y) for x,y in curve] for curve in lines])
            off+=glyph.width+tracking*font['head'].unitsPerEm
        pts=[p for curves in data for curve in curves for p in curve]
        x,y=zip(*pts)
        def norm(k,a):
            return round(4000*((k-min(a))/(max(a)-min(a))-.5))
        yield word,[[[k for p in c for k in (norm(p[0],x),norm(p[1],y))] for c in g] for g in data]
art={}
art.update(glyphs('Liberation Serif:style=Bold',['PRINCIPALITY OF','ZEON','A12','C. AZNABLE','PRINCIPALITY OF ZEON'],5))
art.update(glyphs('DejaVu Sans:style=Bold',['ZAKUII','MS-06S','MS-06','CUSTOM','KEEP OUT','KEEP CLEAR','WARNING','DANGER','CAUTION','280mm BAZOOKA','120mm','100','R','L','E','ZEONIC'],3,.025))
art.update(glyphs('DejaVu Sans:style=Bold',['MS - 06S','M S - 0 6'],3,.22))
# Store the rendered words centered on the page, Y upward. No font at runtime.
(root/'src/type-plates.js').write_text('// Outlined lettering for model markings. Regenerate with docs/type-plates.py.\nexport default '+json.dumps(art,separators=(',',':'))+'\n')
