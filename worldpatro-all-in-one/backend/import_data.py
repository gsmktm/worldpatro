import argparse, json
from pathlib import Path
from storage import connection, import_dataset
from engine import SYSTEMS
p=argparse.ArgumentParser(description='Import independently reviewed calendar mappings into PostgreSQL')
p.add_argument('calendar',choices=[k for k in SYSTEMS if k not in ('ad','saka')]); p.add_argument('csv'); p.add_argument('manifest'); p.add_argument('--confirm-reviewed',action='store_true',required=True)
if __name__=='__main__':
    a=p.parse_args()
    with connection() as conn:
        sid=import_dataset(conn,a.calendar,a.csv,json.loads(Path(a.manifest).read_text()))
    print('Imported source',sid)