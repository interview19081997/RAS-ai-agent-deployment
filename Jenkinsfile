
pipeline {
    agent any

    triggers {
        pollSCM('* * * * *')
    }

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validate') {
            steps {
                sh 'test -f index.html'
                sh 'test -f Dockerfile'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t html-app:latest .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f html-app || true

                    docker run -d \
                    --name html-app \
                    -p 9090:80 \
                    html-app:latest
                '''
            }
        }

        stage('Test Application') {
            steps {
                sh '''
                    docker exec html-app wget -qO- \
                    http://127.0.0.1:80 | grep "Welcome"
                '''
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully!'
        }

        failure {
            echo 'Deployment failed!'
        }
    }
}
