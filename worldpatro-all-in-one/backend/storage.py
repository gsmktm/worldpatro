"""PostgreSQL repository; only explicitly approved datasets are served."""
import os
from contextlib import contextmanager
from engine import TableAdapter

@contextmanager
def connection():
    import psycopg
    with psycopg.connect(os.environ['DATABASE_URL'], connect_timeout=5) as conn:
        yield conn

def load_approved(conn, system):
    adapter = TableAdapter(system)
    with conn.cursor() as cur:
        cur.execute('SELECT id FROM sources WHERE calendar_id=%s AND status=%s', (system,'approved'))
        sources=cur.fetchall()
        if len(sources)>1: raise ValueError('Multiple approved sources: resolve conflict first')
        if not sources: return adapter
        cur.execute('SELECT ad_date,local_date FROM calendar_dates WHERE source_id=%s ORDER BY ad_date',(sources[0][0],))
        for d,v in cur.fetchall():
            if d in adapter.forward or v in adapter.reverse or not v.strip(): raise ValueError('Invalid mapping')
            adapter.forward[d]=v; adapter.reverse[v]=d
        if not adapter.forward: raise ValueError('Approved dataset is empty')
    return adapter

def import_dataset(conn, system, path, manifest):
    adapter=TableAdapter(system); adapter.load(path,manifest)
    with conn.cursor() as cur:
        cur.execute('SELECT id FROM calendar_systems WHERE id=%s FOR UPDATE',(system,))
        if not cur.fetchone(): raise ValueError('Unknown calendar')
        cur.execute('SELECT id FROM sources WHERE calendar_id=%s AND status=%s',(system,'approved'))
        if cur.fetchone(): raise ValueError('Existing approved source; explicit review required')
        cur.execute('INSERT INTO sources(calendar_id,source_url,license,convention,sha256,reviewer,status) VALUES (%s,%s,%s,%s,%s,%s,%s) RETURNING id',(system,manifest['source'],manifest['license'],manifest['convention'],manifest['sha256'],manifest['reviewer'],'approved'))
        sid=cur.fetchone()[0]
        cur.executemany('INSERT INTO calendar_dates(source_id,ad_date,local_date) VALUES (%s,%s,%s)',[(sid,d,v) for d,v in adapter.forward.items()])
    return sid