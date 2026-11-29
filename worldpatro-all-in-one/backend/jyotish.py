"""Traditional Parashara-style conventions; not independently validated astrology."""
from datetime import timedelta, timezone
import math
import swisseph as swe
from astronomy import LOCK, FLAGS, jd, angles, longitude, snapshot
LORDS=['ketu','venus','sun','moon','mars','rahu','jupiter','saturn','mercury']
YEARS=[7,20,6,10,7,18,16,19,17]
DIVISIONS=(1,2,4,9,10,24,60)
def varga(lon,n):
    lon=lon%360; s=int(lon//30); part=min(n-1,int((lon%30)*n/30)); odd=s%2==0
    if n==1:return s+1
    if n==2:return (4 if (part==0)==odd else 3)+1
    if n==4:return (s+3*part)%12+1
    if n==9:return (s+8*(s%3)+part)%12+1
    if n==10:return (s+(0 if odd else 8)+part)%12+1
    if n==24:return ((4 if odd else 3)+part)%12+1
    if n==60:return (s+part)%12+1
    raise ValueError('Unsupported division')
def dasha(dt,moon):
    width=360/27; nak=int(moon/width); idx=nak%9; fraction=(moon%width)/width
    start=dt.astimezone(timezone.utc)-timedelta(days=YEARS[idx]*365.25*fraction); out=[]
    for i in range(9):
        k=(idx+i)%9; end=start+timedelta(days=YEARS[k]*365.25); subs=[]; substart=start
        for a in range(9):
            q=(k+a)%9; subend=substart+timedelta(days=YEARS[k]*YEARS[q]/120*365.25)
            subs.append(dict(lord=LORDS[q],start=substart.isoformat(),end=subend.isoformat())); substart=subend
        out.append(dict(lord=LORDS[k],start=start.isoformat(),end=end.isoformat(),antardasha=subs)); start=end
    return out
def chart(dt,lat,lon):
    if not (-66<lat<66 and -180<=lon<=180):raise ValueError('Supported latitude between -66 and 66 degrees')
    j=jd(dt)
    with LOCK:
        swe.set_sid_mode(swe.SIDM_LAHIRI)
        bodies={k:b for k,b in [('sun',swe.SUN),('moon',swe.MOON),('mars',swe.MARS),('mercury',swe.MERCURY),('jupiter',swe.JUPITER),('venus',swe.VENUS),('saturn',swe.SATURN),('rahu',swe.MEAN_NODE)]}
        positions={k:swe.calc_ut(j,b,FLAGS|swe.FLG_SIDEREAL)[0][0]%360 for k,b in bodies.items()}
        positions['ketu']=(positions['rahu']+180)%360
        positions['lagna']=swe.houses_ex(j,lat,lon,b'W',swe.FLG_SIDEREAL)[1][0]%360
    charts={f'D{n}':{k:varga(v,n) for k,v in positions.items()} for n in DIVISIONS}
    return dict(positions=positions,charts=charts,vimshottari=dasha(dt,positions['moon']),convention='Lahiri; mean nodes; whole sign; 365.25-day dasha year; D60 sign-relative convention',verification='computed_not_independently_verified')
def muhurat(dt,lat,lon,tz):
    data=snapshot(dt,lat,lon,tz)
    return dict(panchang=data['panchang'],sun_events_utc=data['sun_events_utc'],status='inputs_only',message='No auspiciousness ranking: reviewed regional and event-specific rules required.')