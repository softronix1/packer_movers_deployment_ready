pipeline {
    agent any

    environment {
        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '585008079552'

        BACKEND_ECR = '585008079552.dkr.ecr.ap-south-1.amazonaws.com/packers-movers-backend'
        FRONTEND_ECR = '585008079552.dkr.ecr.ap-south-1.amazonaws.com/packers-movers-frontend'

        CLUSTER_NAME = 'packers-movers-eks'
        NAMESPACE = 'packers-movers'

        IMAGE_TAG = "${BUILD_NUMBER}"
    }

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Login to AWS ECR') {
            steps {
                sh '''
                aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com
                '''
            }
        }

        stage('Build Backend Image') {
            steps {
                sh '''
                docker build -t $BACKEND_ECR:$IMAGE_TAG ./backend
                docker tag $BACKEND_ECR:$IMAGE_TAG $BACKEND_ECR:latest
                '''
            }
        }

        stage('Build Frontend Image') {
            steps {
                sh '''
                docker build -t $FRONTEND_ECR:$IMAGE_TAG ./frontend
                docker tag $FRONTEND_ECR:$IMAGE_TAG $FRONTEND_ECR:latest
                '''
            }
        }

        stage('Push Images to ECR') {
            steps {
                sh '''
                docker push $BACKEND_ECR:$IMAGE_TAG
                docker push $BACKEND_ECR:latest

                docker push $FRONTEND_ECR:$IMAGE_TAG
                docker push $FRONTEND_ECR:latest
                '''
            }
        }

        stage('Connect to EKS') {
            steps {
                sh '''
                aws eks update-kubeconfig --region $AWS_REGION --name $CLUSTER_NAME
                '''
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                kubectl set image deployment/backend backend=$BACKEND_ECR:$IMAGE_TAG -n $NAMESPACE
                kubectl set image deployment/frontend frontend=$FRONTEND_ECR:$IMAGE_TAG -n $NAMESPACE

                kubectl rollout status deployment/backend -n $NAMESPACE
                kubectl rollout status deployment/frontend -n $NAMESPACE
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Deployment Successful'
        }

        failure {
            echo 'CI/CD Deployment Failed'
        }
    }
}