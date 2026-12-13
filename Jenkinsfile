pipeline {
    agent { label 'docker-linux' }
    options { disableConcurrentBuilds() }
    environment { COMPOSE_PROJECT_NAME = 'rag-demo' }
    stages {
        stage('Checkout') { steps { checkout scm } }
        stage('Build') { steps { sh 'docker compose build rag' } }
        stage('Unit tests') { steps { sh 'docker compose run --rm --no-deps rag python -m pytest -q' } }
        stage('Prepare models') { steps { sh '''
            docker compose up -d --wait ollama
            docker compose exec -T ollama ollama pull llama3.2:3b
            docker compose exec -T ollama ollama pull nomic-embed-text
        ''' } }
        stage('Ingest and index') { steps { sh 'docker compose run --rm rag python -m app.ingest' } }
        stage('Deploy') { steps { sh 'docker compose up -d rag' } }
        stage('Smoke test') { steps { sh '''
            curl --retry 15 --retry-connrefused --retry-delay 2 -fsS http://localhost:8000/health
            curl --max-time 300 -fsS -H 'Content-Type: application/json' -d '{"question":"What is a Kubernetes Deployment?"}' http://localhost:8000/ask
        ''' } }
    }
}
