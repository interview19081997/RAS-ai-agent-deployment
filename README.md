# DevOps RAG CI/CD demo
Prerequisites: Git, Docker with Compose v2, internet for initial images/models, preferably 16 GB RAM and 15 GB free disk. Python is installed inside the image. No API key required.

Run from repository root:

```sh
docker compose build rag
docker compose run --rm --no-deps rag python -m pytest -q
docker compose up -d --wait ollama
docker compose exec -T ollama ollama pull llama3.2:3b
docker compose exec -T ollama ollama pull nomic-embed-text
docker compose run --rm rag python -m app.ingest
docker compose up -d rag
```
Open http://localhost:8000/docs and try POST /ask with {"question":"What is a Kubernetes Deployment?"}.

Jenkins: create a Pipeline from SCM pointing to your Git repository and Jenkinsfile. Use a Linux agent labeled docker-linux with Docker daemon access, Compose v2, Git and curl. The agent must run on the deployment host (not an isolated container for localhost smoke tests). Docker access is privileged; use a dedicated trusted lab agent. Use default model names for Jenkins. Do not run the manual deployment and Jenkins deployment simultaneously on port 8000. Stop manual deployment with docker compose down first. Jenkins rebuilds the image, tests, pulls models, indexes documents, deploys and checks endpoints. Add/edit data/*.txt and rerun to refresh the index. Index updates are in-place; this demo is not atomic or production-ready. /health checks API liveness only. No registry, authentication, TLS, rollback or automated answer-quality evaluation is included. Stop with docker compose down (or docker compose -p rag-demo down for Jenkins). Volumes persist unless explicitly removed. The Ollama image uses a floating tag; pin a verified version for reproducibility. Dependencies and runtime have not been integration-tested here.
