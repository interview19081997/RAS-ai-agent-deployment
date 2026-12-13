
pipeline {
    agent any

    triggers {
        pollSCM('* * * * *')
    }

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    environment {
        APP_PORT = '5000'
        HOST_PORT = '9090'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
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
                    -p 127.0.0.1:${HOST_PORT}:${APP_PORT} \
                    html-app:latest
                '''
            }
        }

        stage('Test Application') {
            steps {
                retry(10) {
                    sleep 5

                    sh '''
                        docker exec html-app wget -qO- \
                        http://127.0.0.1:${APP_PORT}/
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully!'
        }

        failure {
            echo 'Deployment failed!'
            sh 'docker logs html-app || true'
        }
    }
}
