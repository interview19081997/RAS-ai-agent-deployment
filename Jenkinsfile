pipeline {
    agent any
    triggers { pollSCM('* * * * *') }
    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Validate') {
            steps {
                sh 'test -s index.html && test -s style.css && test -s app.js && test -s Dockerfile'
            }
        }
        stage('Build Docker Image') {
            steps { sh 'docker build -t mini-jira:latest .' }
        }
        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f mini-jira || true
                    docker run -d --name mini-jira -p 127.0.0.1:9090:80 mini-jira:latest
                '''
            }
        }
        stage('Test Application') {
            steps {
                retry(10) {
                    sleep 2
                    sh '''
                        docker exec mini-jira wget -qO- http://127.0.0.1/ > smoke.html
                        grep -q 'Mini Jira' smoke.html
                        docker exec mini-jira wget -qO /dev/null http://127.0.0.1/app.js
                        docker exec mini-jira wget -qO /dev/null http://127.0.0.1/style.css
                    '''
                }
            }
        }
    }
    post {
        success { echo 'Mini Jira deployed successfully on localhost:9090' }
        failure { sh 'docker logs --tail 100 mini-jira || true' }
        always { sh 'rm -f smoke.html' }
    }
}
