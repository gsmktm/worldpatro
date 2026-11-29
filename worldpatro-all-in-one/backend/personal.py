import os, secrets, hashlib, hmac, json
from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, HTTPException, Depends, Header
from pydantic import BaseModel, Field
from storage import connection
from cryptography.fernet import Fernet
router=APIRouter(prefix='/api/v1/personal')
def digest(s): return hashlib.sha256(s.encode()).hexdigest()
def password_hash(p,s): return hashlib.scrypt(p.encode(),salt=bytes.fromhex(s),n=16384,r=8,p=1).hex()
def cipher():
    if not os.getenv('PROFILE_KEY'): raise HTTPException(503,'Profile encryption key not configured')
    return Fernet(os.environ['PROFILE_KEY'].encode())
def db():
    if not os.getenv('DATABASE_URL'): raise HTTPException(503,'Database required')
    with connection() as c: yield c
class Credentials(BaseModel):
    username:str=Field(min_length=3,max_length=80,pattern=r'^[a-zA-Z0-9_.-]+$')
    password:str=Field(min_length=12,max_length=128)
@router.post('/register',status_code=201)
def register(b:Credentials,c=Depends(db)):
    salt=secrets.token_hex(16)
    row=c.execute('INSERT INTO wp_users(username,salt,password_hash) VALUES (%s,%s,%s) ON CONFLICT DO NOTHING RETURNING id',(b.username.lower(),salt,password_hash(b.password,salt))).fetchone()
    if not row: raise HTTPException(409,'Account unavailable')
    return {'id':row[0]}
@router.post('/login')
def login(b:Credentials,c=Depends(db)):
    row=c.execute('SELECT id,salt,password_hash FROM wp_users WHERE username=%s',(b.username.lower(),)).fetchone()
    actual=password_hash(b.password,row[1] if row else '00'*16)
    if not row or not hmac.compare_digest(actual,row[2]): raise HTTPException(401,'Invalid credentials')
    token=secrets.token_urlsafe(32)
    c.execute('INSERT INTO wp_sessions VALUES (%s,%s,%s)',(digest(token),row[0],datetime.now(timezone.utc)+timedelta(hours=8)))
    return {'token':token,'expires_in':28800}
def user(authorization:str=Header(default=''),c=Depends(db)):
    if not authorization.startswith('Bearer ') or len(authorization)!=50: raise HTTPException(401,'Authentication required')
    row=c.execute('SELECT user_id FROM wp_sessions WHERE token_hash=%s AND expires_at>now()',(digest(authorization[7:]),)).fetchone()
    if not row: raise HTTPException(401,'Invalid session')
    return row[0]
@router.post('/logout')
def logout(authorization:str=Header(),u=Depends(user),c=Depends(db)):
    c.execute('DELETE FROM wp_sessions WHERE token_hash=%s',(digest(authorization[7:]),)); return {'ok':True}
class Calendar(BaseModel):
    name:str=Field(min_length=1,max_length=100)
@router.post('/calendars')
def create_calendar(b:Calendar,u=Depends(user),c=Depends(db)):
    return {'id':c.execute('INSERT INTO wp_calendars(owner_id,name) VALUES (%s,%s) RETURNING id',(u,b.name)).fetchone()[0]}
@router.get('/calendars')
def calendars(u=Depends(user),c=Depends(db)):
    return [{'id':r[0],'name':r[1]} for r in c.execute('SELECT id,name FROM wp_calendars WHERE owner_id=%s OR id IN (SELECT calendar_id FROM wp_members WHERE user_id=%s)',(u,u)).fetchall()]
def access(c,k,u,owner=False):
    row=c.execute('SELECT owner_id FROM wp_calendars WHERE id=%s',(k,)).fetchone()
    if not row or (row[0]!=u and (owner or not c.execute('SELECT 1 FROM wp_members WHERE calendar_id=%s AND user_id=%s',(k,u)).fetchone())): raise HTTPException(404,'Calendar not found')
class Member(BaseModel): username:str=Field(min_length=3,max_length=80,pattern=r'^[a-zA-Z0-9_.-]+$')
@router.post('/calendars/{k}/members')
def member(k:int,b:Member,u=Depends(user),c=Depends(db)):
    access(c,k,u,True); r=c.execute('SELECT id FROM wp_users WHERE username=%s',(b.username.lower(),)).fetchone()
    if not r: raise HTTPException(404,'Account not found')
    c.execute('INSERT INTO wp_members VALUES (%s,%s) ON CONFLICT DO NOTHING',(k,r[0]));return {'ok':True}
@router.delete('/calendars/{k}/members/{uid}')
def revoke(k:int,uid:int,u=Depends(user),c=Depends(db)):
    access(c,k,u,True);c.execute('DELETE FROM wp_members WHERE calendar_id=%s AND user_id=%s',(k,uid));return {'ok':True}
class Event(BaseModel):
    title:str=Field(min_length=1,max_length=200)
    start:datetime
    repeat:str=Field(default='none',pattern='^(none|daily|weekly)$')
    count:int=Field(default=1,ge=1,le=366)
    reminder_minutes:int=Field(default=15,ge=0,le=10080)
def occurrences(b):
    if b.start.utcoffset() is None: raise HTTPException(422,'Explicit timezone required')
    if b.repeat=='none' and b.count!=1: raise HTTPException(422,'Nonrecurring count must be one')
    return [b.start+timedelta(days=i*(7 if b.repeat=='weekly' else 1)) for i in range(b.count)]
@router.post('/calendars/{k}/events')
def event(k:int,b:Event,u=Depends(user),c=Depends(db)):
    access(c,k,u,True);occurrences(b)
    return {'id':c.execute('INSERT INTO wp_events(calendar_id,payload) VALUES (%s,%s::jsonb) RETURNING id',(k,b.model_dump_json())).fetchone()[0]}
@router.get('/calendars/{k}/events')
def events(k:int,u=Depends(user),c=Depends(db)):
    access(c,k,u);return [{'id':r[0],**r[1]} for r in c.execute('SELECT id,payload FROM wp_events WHERE calendar_id=%s',(k,)).fetchall()]
@router.delete('/calendars/{k}/events/{eid}')
def delete_event(k:int,eid:int,u=Depends(user),c=Depends(db)):
    access(c,k,u,True);c.execute('DELETE FROM wp_events WHERE calendar_id=%s AND id=%s',(k,eid));return {'ok':True}
@router.get('/calendars/{k}/reminders')
def reminders(k:int,u=Depends(user),c=Depends(db)):
    now=datetime.now(timezone.utc);out=[]
    for r in events(k,u,c):
        b=Event(**r)
        for t in occurrences(b):
            if t-timedelta(minutes=b.reminder_minutes)<=now<=t:out.append({'title':b.title,'start':t})
    return out
class Birth(BaseModel):
    name:str=Field(min_length=1,max_length=100)
    at:datetime
    lat:float=Field(ge=-90,le=90)
    lon:float=Field(ge=-180,le=180)
@router.post('/birth-profiles')
def birth(b:Birth,u=Depends(user),c=Depends(db)):
    if b.at.utcoffset() is None:raise HTTPException(422,'Explicit timezone required')
    return {'id':c.execute('INSERT INTO wp_birth(user_id,ciphertext) VALUES (%s,%s) RETURNING id',(u,cipher().encrypt(b.model_dump_json().encode()).decode())).fetchone()[0]}
@router.get('/birth-profiles')
def births(u=Depends(user),c=Depends(db)):
    return [{'id':r[0],**json.loads(cipher().decrypt(r[1].encode()))} for r in c.execute('SELECT id,ciphertext FROM wp_birth WHERE user_id=%s',(u,)).fetchall()]
@router.delete('/birth-profiles/{pid}')
def delete_birth(pid:int,u=Depends(user),c=Depends(db)):
    c.execute('DELETE FROM wp_birth WHERE id=%s AND user_id=%s',(pid,u));return {'ok':True}
@router.delete('/account')
def delete_account(u=Depends(user),c=Depends(db)):
    c.execute('DELETE FROM wp_users WHERE id=%s',(u,));return {'ok':True}
from fastapi.responses import PlainTextResponse
def ics_classes():
    from icalendar import Calendar, Event
    return Calendar, Event
class ImportICS(BaseModel): text:str=Field(max_length=200000)
@router.get('/calendars/{k}/ics',response_class=PlainTextResponse)
def export_ics(k:int,u=Depends(user),c=Depends(db)):
    ICSCalendar, ICSEvent = ics_classes()
    cal=ICSCalendar();cal.add('prodid','-//WorldPatro//V0.6//EN');cal.add('version','2.0')
    for r in events(k,u,c):
        b=Event(**r); e=ICSEvent();e.add('uid',f'{r["id"]}@worldpatro.local');e.add('dtstamp',datetime.now(timezone.utc));e.add('dtstart',b.start);e.add('summary',b.title)
        if b.repeat!='none':e.add('rrule',{'freq':b.repeat.upper(),'count':b.count})
        cal.add_component(e)
    return PlainTextResponse(cal.to_ical(),media_type='text/calendar')
@router.post('/calendars/{k}/ics')
def import_ics(k:int,b:ImportICS,u=Depends(user),c=Depends(db)):
    ICSCalendar, _ = ics_classes()
    access(c,k,u,True); items=[]
    try:
        for e in ICSCalendar.from_ical(b.text).walk('VEVENT'):
            if any(x in e for x in ('EXDATE','RDATE','RECURRENCE-ID','DTEND','DURATION')):raise ValueError('Unsupported event fields')
            rule=e.get('RRULE'); repeat='none';count=1
            if rule:
                if set(rule.keys())!={'FREQ','COUNT'}:raise ValueError('Only bounded daily/weekly recurrence supported')
                repeat=str(rule['FREQ'][0]).lower();count=int(rule['COUNT'][0])
            start=e.decoded('DTSTART')
            if not isinstance(start,datetime):raise ValueError('Timed events only')
            item=Event(title=str(e['SUMMARY']),start=start,repeat=repeat,count=count);occurrences(item);items.append(item)
            if len(items)>500:raise ValueError('Too many events')
    except Exception as exc:raise HTTPException(422,'Invalid or unsupported ICS event') from exc
    for item in items:event(k,item,u,c)
    return {'imported':len(items)}