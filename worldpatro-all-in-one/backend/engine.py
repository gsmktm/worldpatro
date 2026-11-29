from datetime import date
from pathlib import Path
import csv, hashlib
SYSTEMS = {'ad':'Gregorian','bs':'Bikram Sambat','ns':'Nepal Sambat','vs':'Hindu Vikram Samvat','hijri':'Islamic Hijri','hebrew':'Hebrew','chinese':'Chinese','tibetan':'Tibetan','saka':'Indian national calendar'}
class Unavailable(ValueError): pass
class Gregorian:
    def from_ad(self,d): return d.isoformat()
    def to_ad(self,v): return date.fromisoformat(v)
class Saka:
    def from_ad(self,d):
        import calendar
        start=date(d.year,3,21 if calendar.isleap(d.year) else 22)
        y=d.year
        if d<start:
            y-=1; start=date(y,3,21 if calendar.isleap(y) else 22)
        n=(d-start).days; lengths=[31 if calendar.isleap(y) else 30]+[31]*5+[30]*6
        for m,l in enumerate(lengths,1):
            if n<l:return f'{y-78:04d}-{m:02d}-{n+1:02d}'
            n-=l
        raise ValueError('Out of range')
    def to_ad(self,v):
        from datetime import timedelta
        import calendar
        y,m,d=map(int,v.split('-')); y+=78
        lengths=[31 if calendar.isleap(y) else 30]+[31]*5+[30]*6
        if not 1<=m<=12 or not 1<=d<=lengths[m-1]:raise ValueError('Invalid Saka date')
        return date(y,3,21 if calendar.isleap(y) else 22)+timedelta(days=sum(lengths[:m-1])+d-1)
class TableAdapter:
    def __init__(self,system): self.system=system; self.forward={}; self.reverse={}
    def load(self,path,manifest):
        if manifest.get('status')!='approved' or not all(manifest.get(k) for k in ('source','license','reviewer','sha256','convention')):raise ValueError('Approved provenance required')
        raw=Path(path).read_bytes()
        if hashlib.sha256(raw).hexdigest()!=manifest['sha256']:raise ValueError('Checksum mismatch')
        f={}; r={}
        for row in csv.DictReader(raw.decode('utf-8').splitlines()):
            d=date.fromisoformat(row['ad']); v=row['local_date'].strip()
            if not v or d in f or v in r:raise ValueError('Empty or duplicate mapping')
            f[d]=v;r[v]=d
        if not f:raise ValueError('Empty dataset')
        self.forward,self.reverse=f,r
    def from_ad(self,d):
        if d not in self.forward:raise Unavailable(f'{self.system}: no approved mapping for date')
        return self.forward[d]
    def to_ad(self,v):
        if v not in self.reverse:raise Unavailable(f'{self.system}: no approved mapping for date')
        return self.reverse[v]
ADAPTERS={k:TableAdapter(k) for k in SYSTEMS}; ADAPTERS.update(ad=Gregorian(),saka=Saka())
def convert(source,target,value):return ADAPTERS[target].from_ad(ADAPTERS[source].to_ad(value))
def panchang(sun,moon,ayanamsha):
    import math
    if not all(math.isfinite(x) for x in (sun,moon,ayanamsha)):raise ValueError('Finite angles required')
    phase=(moon-sun)%360; width=360/27
    return {'tithi':int(phase//12)+1,'karana_index':int(phase//6)+1,'nakshatra':int(((moon-ayanamsha)%360)//width)+1,'yoga':int(((moon+sun-2*ayanamsha)%360)//width)+1,'status':'derived_from_supplied_angles'}

from global_calendars import Hebrew, Hijri, Chinese
ADAPTERS.update(hebrew=Hebrew(),hijri=Hijri(),chinese=Chinese())