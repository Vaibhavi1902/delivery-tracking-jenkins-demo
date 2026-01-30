
pipeline {
  agent any

  environment {
    SONAR_TOKEN = credentials('sonar-token')
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('SonarQube Analysis') {
      steps {
        sh '''
        sonar-scanner               -Dsonar.projectKey=delivery-tracking               -Dsonar.sources=backend               -Dsonar.host.url=http://sonarqube:9000               -Dsonar.login=$SONAR_TOKEN
        '''
      }
    }

    stage('Build Docker Images') {
      steps {
        sh 'docker compose build'
      }
    }

    stage('Deploy') {
      steps {
        sh 'docker compose up -d'
      }
    }
  }
}
