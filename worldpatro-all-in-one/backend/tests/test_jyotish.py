from datetime import datetime, timezone
import pytest
from jyotish import chart,varga,dasha,DIVISIONS,muhurat
DT=datetime(2024,1,1,tzinfo=timezone.utc)
def test_chart():
    c=chart(DT,27.7172,85.324); p=c['positions']; assert len(p)==10
    assert (p['ketu']-p['rahu'])%360==pytest.approx(180)
    assert set(c['charts'])=={f'D{n}' for n in DIVISIONS}
    assert all(1<=v<=12 for a in c['charts'].values() for v in a.values())
def test_varga_examples():
    assert varga(0,9)==1 and varga(30,9)==10 and varga(60,9)==7
    assert varga(0,2)==5 and varga(16,2)==4 and varga(30,2)==4
    assert varga(30,10)==10 and varga(8,4)==4
    assert varga(0,24)==5 and varga(30,24)==4
    assert varga(30.6,60)==3
def test_dasha():
    d=dasha(DT,0); assert d[0]['lord']=='ketu'; assert d[0]['start']==DT.isoformat()
    assert len(d)==9 and all(len(x['antardasha'])==9 for x in d)
    assert all(a['end']==b['start'] for a,b in zip(d,d[1:]))
def test_bad_location():
    with pytest.raises(ValueError):chart(DT,90,0)
def test_muhurat():
    assert muhurat(DT,27.7172,85.324,'Asia/Kathmandu')['status']=='inputs_only'