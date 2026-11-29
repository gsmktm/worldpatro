"""Explicit tool routing; model output never supplies facts or executes tools."""
import os, json, urllib.request
from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field, ConfigDict
from fastapi import APIRouter
from engine import convert, SYSTEMS, Unavailable
from astronomy import snapshot
from jyotish import chart
router=APIRouter(prefix='/api/v1/assistant')
KNOWLEDGE={
 'calendar': {'en':'Five engines are implemented. BS, Nepal Sambat, Vikram Samvat and Tibetan require approved mappings.', 'ne':'पाँच पात्रो गणना उपलब्ध छन्। बाँकी चारका लागि प्रमाणित तथ्याङ्क आवश्यक छ।','source':'docs/SOURCES.md'},
 'jyotish': {'en':'Jyotish uses Lahiri and mean nodes; traditional interpretations are not scientifically established predictions.', 'ne':'ज्योतिषमा लाहिरी अयनांश र मध्यम राहु प्रयोग हुन्छ। फलादेश वैज्ञानिक रूपमा प्रमाणित भविष्यवाणी होइन।','source':'docs/V05.md'},
 'privacy': {'en':'Assistant requests are not saved by this module. Do not enter personal information in chat.', 'ne':'यस सहायकले अनुरोध भण्डारण गर्दैन। कुराकानीमा निजी विवरण नराख्नुहोस्।','source':'docs/V07.md'}}
class Request(BaseModel):
    model_config=ConfigDict(extra='forbid')
    language:Literal['en','ne']='en'
    action:Literal['chat','convert','astronomy','kundali','knowledge']='knowledge'
    message:str=Field(default='',max_length=1000)
    topic:Literal['calendar','jyotish','privacy']='calendar'
    source:str='ad'; target:str='bs'; value:str=Field(default='',max_length=40)
    at:datetime|None=None
    lat:float=Field(default=27.7172,ge=-65,le=65)
    lon:float=Field(default=85.324,ge=-180,le=180)
    use_model:bool=False

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise ValueError("Model redirects prohibited")

def local_chat(message,language):
    # Fixed local endpoint; no tools, credentials, birth profiles or retrieved data.
    model=os.getenv('OLLAMA_MODEL','qwen2.5:3b')
    host='http://ollama:11434' if os.getenv('OLLAMA_CONTAINER')=='1' else 'http://127.0.0.1:11434'
    payload={'model':model,'stream':False,'messages':[{'role':'system','content':'Reply in '+('Nepali' if language=='ne' else 'English')+'. General conversation only. Do not calculate dates, astrology, or claim sources. You have no tools.'},{'role':'user','content':message}],'options':{'num_predict':256}}
    req=urllib.request.Request(host+'/api/chat',data=json.dumps(payload).encode(),headers={'Content-Type':'application/json'})
    with urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect()).open(req,timeout=20) as r: return json.loads(r.read(65536))['message']['content']

def orchestrate(q):
    out={'action':q.action,'language':q.language,'status':'ok','citations':[],'data':None,'answer':''}
    try:
        if q.action=='convert':
            if q.source not in SYSTEMS or q.target not in SYSTEMS: raise ValueError('Unknown calendar')
            out.update(data={'value':convert(q.source,q.target,q.value)},citations=['engine.py','docs/SOURCES.md'],status='computed')
        elif q.action in ('astronomy','kundali'):
            if q.at is None: raise ValueError('Timestamp required')
            out.update(data=snapshot(q.at,q.lat,q.lon,'Asia/Kathmandu') if q.action=='astronomy' else chart(q.at,q.lat,q.lon),citations=['astronomy.py' if q.action=='astronomy' else 'jyotish.py'],status='computed_not_independently_verified')
        elif q.action=='chat' and q.use_model:
            out.update(answer=local_chat(q.message,q.language),status='unverified_model_text')
        else:
            k=KNOWLEDGE[q.topic]; out.update(answer=k[q.language],citations=[k['source']])
    except Unavailable:
        out.update(status='unavailable',answer='प्रमाणित मिति उपलब्ध छैन।' if q.language=='ne' else 'Approved date mapping unavailable.')
    except (ValueError,OverflowError): out.update(status='invalid_input',answer='Invalid calculation input.')
    except Exception: out.update(status='unavailable',answer='Local service unavailable.')
    return out
@router.post('/ask')
def ask(q:Request): return orchestrate(q)