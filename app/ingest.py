import hashlib
from pathlib import Path
from langchain_text_splitters import RecursiveCharacterTextSplitter
from app.rag import store

def ingest():
    db = store()
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80)
    docs = []
    for path in sorted(Path('data').glob('*.txt')):
        docs.extend(splitter.create_documents([path.read_text(encoding='utf-8')], [{'source': path.name}]))
    if not docs:
        raise RuntimeError('No source documents found')
    ids = [hashlib.sha256(f'{d.metadata["source"]}:{i}:{d.page_content}'.encode()).hexdigest() for i,d in enumerate(docs)]
    db.add_documents(docs, ids=ids)
    stale = set(db.get()['ids']) - set(ids)
    if stale:
        db.delete(ids=list(stale))
    print(f'Indexed {len(docs)} chunks')

if __name__ == '__main__':
    ingest()
