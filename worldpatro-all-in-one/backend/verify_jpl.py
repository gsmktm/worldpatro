"""Live Horizons comparison; failure is never treated as verification."""
import json, urllib.parse, urllib.request, csv
from datetime import datetime, timezone
from astronomy import jd, longitude, BODIES, LOCK

def run():
    results=[]
    for stamp in ['2024-01-01T00:00:00+00:00','2026-11-29T00:00:00+00:00']:
        j=jd(datetime.fromisoformat(stamp))
        for name,code in [('sun','10'),('moon','301'),('mars','499')]:
            params={'format':'json','COMMAND':f"'{code}'",'CENTER':"'500@399'",'EPHEM_TYPE':"'OBSERVER'",'TLIST':f"'{j}'",'QUANTITIES':"'31'",'CSV_FORMAT':"'YES'"}
            url='https://ssd.jpl.nasa.gov/api/horizons.api?'+urllib.parse.urlencode(params)
            with urllib.request.urlopen(url,timeout=15) as r: raw=json.load(r)
            body=raw['result']; rows=list(csv.reader(body.split('$$SOE')[1].split('$$EOE')[0].strip().splitlines()))
            # Horizons quantity 31: observer ecliptic longitude and latitude; final empty CSV field.
            fields=[x.strip() for x in rows[0] if x.strip()]; ref=float(fields[-2]); lat=float(fields[-1]); assert 0<=ref<=360 and -90<=lat<=90
            with LOCK: computed=longitude(j,BODIES[name])
            error=abs((computed-ref+180)%360-180)
            results.append(dict(at=stamp,body=name,reference=ref,computed=computed,error_deg=error,within_target=error<=0.01,raw=body,url=url))
    return results
if __name__=='__main__':
    result=run(); print(json.dumps(result,indent=2)); raise SystemExit(0 if all(x['within_target'] for x in result) else 1)