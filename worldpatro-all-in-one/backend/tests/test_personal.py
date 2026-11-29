import pytest
from fastapi import HTTPException
from personal import password_hash,digest,Event,occurrences,access,cipher
from datetime import datetime,timezone
from cryptography.fernet import Fernet

def test_password():
    assert password_hash('long-password','00'*16)!=password_hash('long-password','01'*16)
    assert len(digest('token'))==64

def test_recurrence():
    b=Event(title='test',start=datetime(2026,1,1,tzinfo=timezone.utc),repeat='weekly',count=3)
    assert (occurrences(b)[2]-b.start).days==14

def test_naive_rejected():
    with pytest.raises(HTTPException):occurrences(Event(title='test',start=datetime(2026,1,1)))

def test_encryption(monkeypatch):
    monkeypatch.setenv('PROFILE_KEY',Fernet.generate_key().decode()); f=cipher(); t=f.encrypt(b'private');assert b'private' not in t and f.decrypt(t)==b'private'

def test_access_denied():
    from unittest.mock import MagicMock
    c=MagicMock();c.execute.return_value.fetchone.side_effect=[(1,),None]
    with pytest.raises(HTTPException) as e:access(c,1,2)
    assert e.value.status_code==404