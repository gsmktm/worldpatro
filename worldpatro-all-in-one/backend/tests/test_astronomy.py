from datetime import datetime,timezone
import pytest
from astronomy import snapshot,jd

def test_snapshot():
    d=datetime(2024,4,8,18,21,tzinfo=timezone.utc)
    s=snapshot(d,27.7172,85.324,'Asia/Kathmandu')
    assert min(s['moon']['elongation_deg'],360-s['moon']['elongation_deg'])<1
    assert s['sun_events_utc']['sunrise']<s['sun_events_utc']['sunset']
    assert len(s['planet_longitudes_deg'])==9
    assert all(datetime.fromisoformat(v)>d for v in s['panchang']['ends_utc'].values())
    assert 1<=s['panchang']['tithi']<=30

def test_naive():
    with pytest.raises(ValueError):jd(datetime(2024,1,1))

def test_coordinates():
    with pytest.raises(ValueError):snapshot(datetime.now(timezone.utc),91,0,'UTC')