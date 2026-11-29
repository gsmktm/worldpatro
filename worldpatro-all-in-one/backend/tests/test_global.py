from datetime import date,timedelta
import pytest
from engine import convert
@pytest.mark.parametrize('system,ad,local',[('hebrew','2023-09-16','5784-07-01'),('hijri','2023-07-19','1445-01-01'),('chinese','2024-02-10','2024-01-01'),('chinese','2023-03-22','2023-02bis-01')])
def test_examples(system,ad,local):
    assert convert('ad',system,ad)==local
    assert convert(system,'ad',local)==ad
@pytest.mark.parametrize('system',['hebrew','hijri','chinese'])
def test_roundtrip(system):
    for i in range(800):
        d=(date(2023,1,1)+timedelta(days=i)).isoformat()
        assert convert(system,'ad',convert('ad',system,d))==d
@pytest.mark.parametrize('system,value',[('hebrew','5784-13-31'),('hijri','1445-02-30'),('chinese','2024-01-32')])
def test_invalid(system,value):
    with pytest.raises(ValueError):convert(system,'ad',value)