from datetime import datetime
from zoneinfo import ZoneInfo
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from engine import SYSTEMS, ADAPTERS, TableAdapter, convert, Unavailable, panchang
import json, os
from contextlib import asynccontextmanager
from storage import connection, load_approved
from pathlib import Path
@asynccontextmanager
async def lifespan(app):
    root=Path(os.getenv('DATA_DIR','data'))
    loaded={}
    if os.getenv('DATABASE_URL'):
        with connection() as conn:
            for k in SYSTEMS:
                if isinstance(ADAPTERS[k],TableAdapter): loaded[k]=load_approved(conn,k)
    else:
        for k in SYSTEMS:
            if isinstance(ADAPTERS[k],TableAdapter):
                a=TableAdapter(k)
                if (root/f'{k}.json').exists(): a.load(root/f'{k}.csv',json.loads((root/f'{k}.json').read_text()))
                loaded[k]=a
    ADAPTERS.update(loaded)
    yield
app=FastAPI(title='WorldPatro OS',version='0.9.1',lifespan=lifespan)
class Conversion(BaseModel):
    source:str; target:str; value:str
class Angles(BaseModel):
    sun:float; moon:float; ayanamsha:float
@app.get('/health')
def health():return {'status':'ok','version':'0.9.1'}
@app.get('/api/v1/calendars')
def calendars():return [{'id':k,'name':v,'convention':getattr(ADAPTERS[k],'convention',None),'status':('algorithmic' if not isinstance(ADAPTERS[k],TableAdapter) else 'dataset_loaded' if ADAPTERS[k].forward else 'awaiting_verified_data')} for k,v in SYSTEMS.items()]
@app.get('/api/v1/calendars/today')
def today():
    d=datetime.now(ZoneInfo('Asia/Kathmandu')).date(); out=[]
    for k,v in SYSTEMS.items():
        try:out.append({'id':k,'name':v,'value':ADAPTERS[k].from_ad(d),'status':'available'})
        except (Unavailable, ValueError):out.append({'id':k,'name':v,'value':None,'status':'awaiting_verified_data'})
    return {'timezone':'Asia/Kathmandu','calendars':out}
@app.post('/api/v1/dates/convert')
def conversion(body:Conversion):
    if body.source not in SYSTEMS or body.target not in SYSTEMS:raise HTTPException(422,'Unknown calendar')
    try:return {'value':convert(body.source,body.target,body.value),'engine_version':'0.9.1'}
    except Unavailable as e:raise HTTPException(409,str(e))
    except (ValueError,OverflowError) as e:raise HTTPException(422,str(e))
@app.post('/api/v1/panchang/angles')
def angles(body:Angles):
    try:return panchang(body.sun,body.moon,body.ayanamsha)
    except ValueError as e:raise HTTPException(422,str(e))

@app.get('/api/v1/astronomy/snapshot')
def astronomy_snapshot(at:datetime, lat:float=27.7172, lon:float=85.3240, tz:str='Asia/Kathmandu'):
    from astronomy import snapshot
    from zoneinfo import ZoneInfoNotFoundError
    try:return snapshot(at,lat,lon,tz)
    except (ValueError,ZoneInfoNotFoundError,OverflowError) as e:raise HTTPException(422,str(e))

def kundali(at:datetime,lat:float=27.7172,lon:float=85.3240):
    from jyotish import chart
    try:return chart(at,lat,lon)
    except (ValueError,OverflowError) as e:raise HTTPException(422,str(e))

@app.get('/api/v1/jyotish/muhurat')
def muhurat_inputs(at:datetime,lat:float=27.7172,lon:float=85.3240,tz:str='Asia/Kathmandu'):
    from jyotish import muhurat
    from zoneinfo import ZoneInfoNotFoundError
    try:return muhurat(at,lat,lon,tz)
    except (ValueError,OverflowError,ZoneInfoNotFoundError) as e:raise HTTPException(422,str(e))

from personal import router as personal_router
app.include_router(personal_router)
@app.middleware('http')
async def privacy_headers(request,call_next):
    response=await call_next(request)
    if request.url.path.startswith('/api/v1/personal') or '/jyotish/' in request.url.path or request.url.path.startswith('/api/v1/assistant'): response.headers['Cache-Control']='no-store'
    response.headers['X-Content-Type-Options']='nosniff'
    response.headers['Referrer-Policy']='no-referrer'
    return response

from assistant import router as assistant_router
app.include_router(assistant_router)
class PrivateChart(BaseModel):
    at:datetime; lat:float=27.7172; lon:float=85.324
@app.post('/api/v1/jyotish/kundali')
def private_chart(body:PrivateChart): return kundali(body.at,body.lat,body.lon)