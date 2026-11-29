from fastapi.testclient import TestClient
from main import app
from assistant import NoRedirect
from personal import user, Member
from fastapi import HTTPException
from unittest.mock import MagicMock
import pytest
from pydantic import ValidationError

def test_birth_get_removed():
    assert TestClient(app).get('/api/v1/jyotish/kundali').status_code==405

def test_security_headers():
    r=TestClient(app).get('/health'); assert r.headers['x-content-type-options']=='nosniff'; assert r.headers['referrer-policy']=='no-referrer'

def test_redirect_blocked():
    with pytest.raises(ValueError): NoRedirect().redirect_request(None,None,302,'',{},'https://example.com')

def test_malformed_token_no_query():
    c=MagicMock()
    with pytest.raises(HTTPException): user('Bearer short',c)
    c.execute.assert_not_called()

def test_member_validation():
    with pytest.raises(ValidationError): Member(username='x'*81)