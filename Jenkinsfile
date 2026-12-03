pipeline {
    agent { label 'sydney-build' }

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
        timeout(time: 45, unit: 'MINUTES')
    }

    environment {
        AWS_REGION = 'ap-southeast-2'
        AWS_ACCOUNT_ID = '539940897583'
        CLUSTER_NAME = 'packers-movers-eks'
        NAMESPACE = 'packers-movers'
        AWS_PAGER = ''
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    def revision = sh(script: 'git rev-parse --short=12 HEAD', returnStdout: true).trim()
                    env.IMAGE_TAG = revision + '-' + env.BUILD_NUMBER
                    env.REGISTRY = env.AWS_ACCOUNT_ID + '.dkr.ecr.' + env.AWS_REGION + '.amazonaws.com'
                    env.BACKEND_IMAGE = env.REGISTRY + '/packers-movers-backend:' + env.IMAGE_TAG
                    env.FRONTEND_IMAGE = env.REGISTRY + '/packers-movers-frontend:' + env.IMAGE_TAG
                    env.RELEASE_DIR = sh(script: 'mktemp -d', returnStdout: true).trim()
                    env.DOCKER_CONFIG = env.RELEASE_DIR + '/docker'
                    env.KUBECONFIG = env.RELEASE_DIR + '/kubeconfig'
                }
            }
        }

        stage('Verify agent and deployment access') {
            steps {
                sh '''
                    set -eu
                    for tool in docker aws kubectl; do
                        command -v "$tool" || { echo "Missing on Jenkins agent: $tool"; exit 1; }
                    done
                    docker version
                    account=$(aws sts get-caller-identity --query Account --output text)
                    if [ "$account" != "$AWS_ACCOUNT_ID" ]; then
                        echo "Unexpected AWS account: $account"
                        exit 1
                    fi
                    aws eks update-kubeconfig --region "$AWS_REGION" --name "$CLUSTER_NAME"
                    kubectl auth can-i create deployments.apps -n "$NAMESPACE"
                    kubectl auth can-i patch deployments.apps -n "$NAMESPACE"
                    kubectl get secret backend-secret -n "$NAMESPACE" -o name
                '''
            }
        }

        stage('Build application images') {
            steps {
                sh '''
                    set -eu
                    docker build -t "$BACKEND_IMAGE" ./backend
                    docker build -t "$FRONTEND_IMAGE" ./frontend
                '''
            }
        }

        stage('Push images to ECR') {
            steps {
                sh '''
                    set -eu
                    mkdir -p "$DOCKER_CONFIG"
                    aws ecr get-login-password --region "$AWS_REGION" |
                        docker login --username AWS --password-stdin "$REGISTRY"
                    docker push "$BACKEND_IMAGE"
                    docker push "$FRONTEND_IMAGE"
                '''
            }
        }

        stage('Migrate database') {
            steps {
                sh '''
                    set -eu
                    sed "s|BACKEND_IMAGE|$BACKEND_IMAGE|g" k8s/migrate-job.yaml > "$RELEASE_DIR/migrate.yaml"
                    job=$(kubectl create -n "$NAMESPACE" -f "$RELEASE_DIR/migrate.yaml" -o name)
                    echo "Waiting for $job"
                    kubectl wait -n "$NAMESPACE" --for=condition=complete --timeout=6m "$job"
                '''
            }
        }

        stage('Deploy backend and frontend') {
            steps {
                sh '''
                    set -eu
                    for app in backend frontend; do
                        case "$app" in
                            backend) image="$BACKEND_IMAGE" ;;
                            frontend) image="$FRONTEND_IMAGE" ;;
                        esac
                        kubectl apply -n "$NAMESPACE" -f "k8s/$app-service.yaml"
                        kubectl set image --local -f "k8s/$app-deployment.yaml" "$app=$image" -o yaml > "$RELEASE_DIR/$app.yaml"
                        kubectl apply -n "$NAMESPACE" -f "$RELEASE_DIR/$app.yaml"
                        kubectl rollout status -n "$NAMESPACE" "deployment/$app" --timeout=5m
                    done
                '''
            }
        }

        stage('Verify application') {
            steps {
                sh '''
                    set -eu
                    kubectl exec -n "$NAMESPACE" deployment/frontend -- wget -qO /dev/null http://127.0.0.1/
                    kubectl exec -n "$NAMESPACE" deployment/frontend -- wget -qO /dev/null http://127.0.0.1/api/register/
                    kubectl get services -n "$NAMESPACE"
                '''
            }
        }
    }

    post {
        success {
            echo "Deployed ${env.IMAGE_TAG} to ${env.CLUSTER_NAME}/${env.NAMESPACE}"
        }
        cleanup {
            script {
                if (env.RELEASE_DIR) {
                    sh 'rm -rf -- "$RELEASE_DIR"'
                }
            }
        }
    }
}
