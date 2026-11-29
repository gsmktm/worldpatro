from datetime import date,timedelta
from functools import lru_cache
from pyluach import dates
import re, subprocess, json

class Hebrew:
    convention='Fixed rabbinic calendar; Nisan=1; Adar II=13'
    def from_ad(self,d):
        h=dates.GregorianDate(d.year,d.month,d.day).to_heb()
        return f'{h.year:04d}-{h.month:02d}-{h.day:02d}'
    def to_ad(self,v):
        y,m,d=map(int,v.split('-')); g=dates.HebrewDate(y,m,d).to_greg()
        return date(g.year,g.month,g.day)

class Hijri:
    convention='Tabular Islamic civil calendar; Friday epoch; not moon sighting'
    epoch=date(622,7,19)
    def start(self,y):return 354*(y-1)+(3+11*y)//30
    def to_ad(self,v):
        y,m,d=map(int,v.split('-'))
        if y<1 or not 1<=m<=12:raise ValueError('Invalid Hijri date')
        length=30 if m%2 or (m==12 and (11*y+14)%30<11) else 29
        if not 1<=d<=length:raise ValueError('Invalid Hijri day')
        return self.epoch+timedelta(days=self.start(y)+29*(m-1)+m//2+d-1)
    def from_ad(self,d):
        n=(d-self.epoch).days
        if n<0:raise ValueError('Before Hijri epoch')
        y=(30*n+10646)//10631
        while self.start(y)>n:y-=1
        while self.start(y+1)<=n:y+=1
        for m in range(12,0,-1):
            offset=self.start(y)+29*(m-1)+m//2
            if n>=offset:return f'{y:04d}-{m:02d}-{n-offset+1:02d}'

# ICU Chinese calendar via Node, preserving leap month marker.
JS="""const f=new Intl.DateTimeFormat('en-u-ca-chinese',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});let d=new Date(process.argv[1]);let n=Number(process.argv[2]);let a=[];for(let i=0;i<n;i++){let p=Object.fromEntries(f.formatToParts(d).map(x=>[x.type,x.value]));a.push([d.toISOString().slice(0,10),p.relatedYear+'-'+p.month.padStart(p.month.endsWith('bis')?5:2,'0')+'-'+p.day.padStart(2,'0')]);d.setUTCDate(d.getUTCDate()+1)}console.log(JSON.stringify(a));"""
@lru_cache(maxsize=16)
def chinese_year(y):
    if not 1900<=y<=2100:raise ValueError('Chinese supported Gregorian years 1900–2100')
    return dict(json.loads(subprocess.check_output(['node','-e',JS,f'{y}-01-01',str((date(y+1,1,1)-date(y,1,1)).days)],timeout=10)))
class Chinese:
    convention='ICU Chinese calendar; related Gregorian year; bis denotes leap month; UTC civil date'
    def from_ad(self,d):return chinese_year(d.year)[d.isoformat()]
    def to_ad(self,v):
        if not re.fullmatch(r'\d{4}-\d{2}(?:bis)?-\d{2}',v):raise ValueError('Use YYYY-MM-DD or YYYY-MMbis-DD')
        y=int(v[:4]); matches=[k for yr in (y,y+1) if 1900<=yr<=2100 for k,val in chinese_year(yr).items() if val==v]
        if len(matches)!=1:raise ValueError('Invalid or unsupported Chinese date')
        return date.fromisoformat(matches[0])