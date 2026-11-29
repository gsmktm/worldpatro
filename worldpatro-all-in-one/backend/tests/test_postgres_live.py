import os, pytest, hashlib
from storage import connection, import_dataset, load_approved
from datetime import date
@pytest.mark.skipif(not os.getenv('TEST_DATABASE_URL'),reason='Dedicated disposable PostgreSQL required')
def test_live(tmp_path,monkeypatch):
    monkeypatch.setenv('DATABASE_URL',os.environ['TEST_DATABASE_URL'])
    p=tmp_path/'fixture.csv'; p.write_text('ad,local_date\n2024-01-01,TEST-ONLY\n')
    m=dict(status='approved',source='test fixture only',license='test',reviewer='test',convention='test',sha256=hashlib.sha256(p.read_bytes()).hexdigest())
    with connection() as c:
        try:
            import_dataset(c,'bs',p,m)
            assert load_approved(c,'bs').from_ad(date(2024,1,1))=='TEST-ONLY'
        finally:c.rollback()