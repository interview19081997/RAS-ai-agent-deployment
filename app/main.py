from fastapi import FastAPI
from pydantic import BaseModel, Field
from app.rag import answer

app = FastAPI(title='DevOps RAG API')

class Query(BaseModel):
    question: str = Field(min_length=1, max_length=2000)

@app.get('/health')
def health():
    return {'status': 'ok'}

@app.post('/ask')
def ask(query: Query):
    return answer(query.question)
