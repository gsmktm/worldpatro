from datetime import date,timedelta
import pytest
from engine import *
from fastapi.testclient import TestClient
from main import app

def test_gregorian():assert convert('ad','ad','2024-02-29')=='2024-02-29'
def test_saka():
    assert convert('ad','saka','2024-03-21')=='1946-01-01'
    assert convert('ad','saka','2023-03-22')=='1945-01-01'
    for i in range(800):
        d=(date(2023,1,1)+timedelta(days=i)).isoformat(); assert convert('saka','ad',convert('ad','saka',d))==d
@pytest.mark.parametrize('k',['bs','ns','vs','tibetan'])
def test_missing(k):
    with pytest.raises(Unavailable):convert('ad',k,'2024-01-01')
def test_angles():assert panchang(120,180,0)['tithi']==6
def test_api():
    c=TestClient(app);assert len(c.get('/api/v1/calendars').json())==9
    assert c.post('/api/v1/dates/convert',json={'source':'ad','target':'bs','value':'2024-01-01'}).status_code==409
    assert c.post('/api/v1/dates/convert',json={'source':'ad','target':'ad','value':'2023-02-29'}).status_code==422