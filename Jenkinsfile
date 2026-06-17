pipeline {
    agent any

    tools {
        maven 'Maven 3'
        jdk 'JDK 11'
    }

    stages {
        stage('Checkout') {
            steps {
                // Configura tu repositorio SCM aquí
                // git branch: 'main', credentialsId: 'github-cred', url: 'https://github.com/tu-repo/tu-proyecto.git'
                echo 'Checking out source code...'
            }
        }
        
        stage('Build & Test') {
            steps {
                // Ejecuta los tests de cucumber a través del Failsafe plugin
                bat 'mvn clean verify'
            }
        }
        
        stage('Serenity Report') {
            steps {
                // Agrega y genera los reportes de Serenity
                bat 'mvn serenity:aggregate'
            }
        }
    }
    
    post {
        always {
            // Publicar el reporte HTML de Serenity en Jenkins
            // Requiere el plugin HTML Publisher en Jenkins
            publishHTML(target: [
                allowMissing: false, 
                alwaysLinkToLastBuild: true, 
                keepAll: true, 
                reportDir: 'target/site/serenity', 
                reportFiles: 'index.html', 
                reportName: 'Serenity HTML Report'
            ])
            
            // Publicar los resultados en formato JUnit
            junit 'target/failsafe-reports/*.xml'
        }
    }
}
