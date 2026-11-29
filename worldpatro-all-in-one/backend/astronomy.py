"""Swiss Ephemeris Moshier mode; AGPL dependency, no external ephemeris files.
Geocentric apparent tropical ecliptic longitude, Lahiri sidereal Panchang.
"""
import math
from datetime import datetime, timezone, timedelta
from zoneinfo import ZoneInfo
from threading import RLock
import swisseph as swe
from engine import panchang
LOCK=RLock()
FLAGS=swe.FLG_MOSEPH
BODIES={'sun':swe.SUN,'moon':swe.MOON,'mercury':swe.MERCURY,'venus':swe.VENUS,'mars':swe.MARS,'jupiter':swe.JUPITER,'saturn':swe.SATURN,'uranus':swe.URANUS,'neptune':swe.NEPTUNE}
def jd(dt):
    if dt.tzinfo is None: raise ValueError('Timezone offset required')
    dt=dt.astimezone(timezone.utc)
    if not 1900<=dt.year<=2100: raise ValueError('Supported years 1900–2100')
    return swe.julday(dt.year,dt.month,dt.day,dt.hour+dt.minute/60+(dt.second+dt.microsecond/1e6)/3600)
def iso(j):
    y,m,d,h=swe.revjul(j)
    return (datetime(y,m,d,tzinfo=timezone.utc)+timedelta(hours=h)).isoformat()
def longitude(j,b): return swe.calc_ut(j,b,FLAGS)[0][0]
def angles(j):
    swe.set_sid_mode(swe.SIDM_LAHIRI)
    return longitude(j,swe.SUN),longitude(j,swe.MOON),swe.get_ayanamsa_ut(j)
def quantities(j):
    s,m,a=angles(j); return [(m-s)%360,(m-a)%360,(m+s-2*a)%360]
def boundary(j,index,width):
    start=quantities(j)[index]; remaining=width-start%width
    lo=j; hi=j
    for _ in range(96):
        hi+=1/24
        if (quantities(hi)[index]-start)%360>=remaining: break
    else: raise ValueError('Boundary not bracketed')
    for _ in range(24):
        mid=(lo+hi)/2
        if (quantities(mid)[index]-start)%360>=remaining: hi=mid
        else: lo=mid
    return iso(hi)
def snapshot(dt,lat,lon,tz):
    if not (-90<lat<90 and -180<=lon<=180): raise ValueError('Invalid coordinates')
    zone=ZoneInfo(tz); j=jd(dt); local=dt.astimezone(zone); midnight=local.replace(hour=0,minute=0,second=0,microsecond=0); start=jd(midnight); end=jd(midnight+timedelta(days=1))
    with LOCK:
        s,m,a=angles(j); phase=(m-s)%360
        p=panchang(s,m,a); k=p['karana_index']; p['karana_name']='Kimstughna' if k==1 else ['Shakuni','Chatushpada','Naga'][k-58] if k>=58 else ['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'][(k-2)%7]
        p['ends_utc']={name:boundary(j,i,w) for name,i,w in [('tithi',0,12),('karana',0,6),('nakshatra',1,360/27),('yoga',2,360/27)]}
        events={}
        for name,flag in [('sunrise',swe.CALC_RISE),('sunset',swe.CALC_SET)]:
            code,times=swe.rise_trans(start,swe.SUN,flag,(lon,lat,0),0,15,FLAGS)
            events[name]=iso(times[0]) if code==0 and times[0]<end else None
        p['vara_civil']=local.strftime('%A'); p['vara_sunrise']= (local-timedelta(days=1) if events['sunrise'] and dt<datetime.fromisoformat(events['sunrise']) else local).strftime('%A') if events['sunrise'] else None
        return {'engine':'Swiss Ephemeris Moshier','engine_version':swe.version,'verification':'computed_not_jpl_verified','utc':dt.astimezone(timezone.utc).isoformat(),'timezone':tz,'latitude':lat,'longitude':lon,'sun_events_utc':events,'moon':{'elongation_deg':phase,'illuminated_fraction_approx':(1-math.cos(math.radians(phase)))/2,'phase_octant':['New','Waxing crescent','First quarter','Waxing gibbous','Full','Waning gibbous','Last quarter','Waning crescent'][int((phase+22.5)//45)%8]},'planet_longitudes_deg':{name:longitude(j,b) for name,b in BODIES.items()},'panchang':p,'ayanamsha_deg':a,'convention':'Lahiri; apparent geocentric; sea-level standard sunrise; instant Panchang'}