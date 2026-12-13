from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health():
    assert client.get('/health').json() == {'status': 'ok'}

def test_validation():
    assert client.post('/ask', json={'question': ''}).status_code == 422

def test_ask(monkeypatch):
    monkeypatch.setattr('app.main.answer', lambda q: {'answer': 'Deployment manages replicas', 'sources': ['kubernetes.txt']})
    assert client.post('/ask', json={'question': 'What is a deployment?'}).json()['sources'] == ['kubernetes.txt']
