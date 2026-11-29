from datetime import date
from unittest.mock import MagicMock
import hashlib
import pytest
from engine import TableAdapter, Unavailable
from storage import load_approved, import_dataset

def fixture(tmp_path, text='ad,local_date\n2024-01-01,TEST-ONLY\n'):
    p=tmp_path/'test.csv'; p.write_text(text)
    return p,dict(status='approved',source='test fixture only',license='test',reviewer='test',convention='test',sha256=hashlib.sha256(p.read_bytes()).hexdigest())

def test_checksum(tmp_path):
    p,m=fixture(tmp_path);m['sha256']='0'*64
    with pytest.raises(ValueError,match='Checksum'):TableAdapter('bs').load(p,m)

def test_duplicate(tmp_path):
    p,m=fixture(tmp_path,'ad,local_date\n2024-01-01,A\n2024-01-02,A\n')
    with pytest.raises(ValueError):TableAdapter('bs').load(p,m)

def test_pending(tmp_path):
    p,m=fixture(tmp_path);m['status']='pending'
    with pytest.raises(ValueError):TableAdapter('bs').load(p,m)

def test_db_empty():
    conn=MagicMock();cur=conn.cursor.return_value.__enter__.return_value;cur.fetchall.return_value=[]
    with pytest.raises(Unavailable):load_approved(conn,'ns').from_ad(date(2024,1,1))

def test_db_load():
    conn=MagicMock();cur=conn.cursor.return_value.__enter__.return_value;cur.fetchall.side_effect=[[(1,)],[(date(2024,1,1),'TEST-ONLY')]]
    a=load_approved(conn,'bs');assert a.to_ad('TEST-ONLY')==date(2024,1,1)

def test_db_conflict():
    conn=MagicMock();cur=conn.cursor.return_value.__enter__.return_value;cur.fetchall.return_value=[(1,),(2,)]
    with pytest.raises(ValueError):load_approved(conn,'bs')

def test_import(tmp_path):
    p,m=fixture(tmp_path);conn=MagicMock();cur=conn.cursor.return_value.__enter__.return_value;cur.fetchone.side_effect=[('bs',),None,(42,)]
    assert import_dataset(conn,'bs',p,m)==42
    cur.executemany.assert_called_once()