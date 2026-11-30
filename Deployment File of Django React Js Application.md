**1. Architecture**



Developer pushes code to GitHub

      ↓

Jenkins Pipeline

     ↓

Build Docker Images

      ↓

Push Images to AWS ECR
      ↓

Deploy to AWS EKS Kubernetes

       ↓

React Frontend Pod + Django Backend Pod

     ↓

Django connects to AWS RDS MySQL





**2. Project Structure**



Packers\_Movers\_Management/

│

├── backend/

│   ├── Dockerfile

│   ├── requirements.txt

│   ├── manage.py

│   └── backend/

│       └── settings.py

│

├── frontend/

│   ├── Dockerfile

│   ├── nginx.conf

│   ├── package.json

│   └── src/

│

├── terraform/

│   ├── provider.tf

│   ├── variables.tf

│   ├── vpc.tf

│   ├── ecr.tf

│   ├── rds.tf

│   ├── eks.tf

│   └── outputs.tf

│

├── ansible/

│   ├── inventory.ini

│   └── jenkins-setup.yml

│

├── k8s/

│   ├── namespace.yaml

│   ├── secret.yaml

│   ├── backend-deployment.yaml

│   ├── backend-service.yaml

│   ├── frontend-deployment.yaml

│   ├── frontend-service.yaml

│   └── ingress.yaml

│

**└── Jenkinsfile**



**Step 1:**

1. Create an AWS Account: Go to aws.amazon.com and create a free tier account. Add your billing details



2. Create an IAM Admin User: Do not use your root account for deployment. Go to the AWS IAM console, 

&#x09;create a user 	(e.g., devops-admin), give them "AdministratorAccess", 

&#x09;and generate an **Access Key** and **Secret Key**



&#x09;

&#x09;3) Install AWS CLI: AWS CLI is available for Windows, MAC and Linux distribution of OS.



&#x09;	a) For windows : https://awscli.amazonaws.com/AWSCLIV2.msi (download and install)

&#x09;

&#x09;	b) MAC and Linux: Please follow these steps (execute below commands)



&#x09;		$ sudo apt-get install -y python-dev python-pip

&#x09;		$ sudo pip install awscli



&#x09;4) Once Installation completed then execute below commands



&#x09;	$ aws --version (It should give AWS CLI version)

&#x09;	$ aws configure (To connect with AWS Cloud)



&#x09;Note: AWS configure command will ask for access key, secret access key, region and output format.







Terraform 


Configure Kubernetes:
------------------------

aws eks update-kubeconfig --region ap-south-1 --name packers-movers-eks
kubectl get nodes



ssh-keygen -t rsa -b 4096 -f C:\\Users\\ADMIN\\.ssh\\packers-movers-key





Connect kubectl to EKS







**sudo docker exec jenkins cat /var/jenkins\_home/secrets/initialAdminPassword**







**sudo docker exec -u root -it jenkins bash**


cd ansible
ansible-playbook -i inventory.ini jenkins-setup.yml


sudo cat /var/lib/jenkins/secrets/initialAdminPassword


sudo cat /var/lib/jenkins/secrets/initialAdminPassword


**STEP 1 — Install Required Jenkins Plugins**





In Jenkins:



Manage Jenkins

→ Plugins

→ Available Plugins



Install these:



Docker

Docker Pipeline

Pipeline

Git

GitHub

Kubernetes

Kubernetes CLI

AWS Credentials

Blue Ocean

SSH Agent

Credentials Binding



Restart Jenkins if asked.



**STEP 2 — Install Docker Inside Jenkins Container**



**SSH into EC2:**



ssh -i C:\\Users\\ADMIN\\.ssh\\packers-movers-key ubuntu@3.110.159.239



Run:



sudo docker exec -u root -it jenkins bash



Now inside Jenkins container install Docker CLI:



apt update

apt install docker.io -y



Verify:



docker --version



Exit container:



exit

STEP 3 — Configure AWS CLI Inside Jenkins Container



Again enter container:



sudo docker exec -u root -it jenkins bash



Install AWS CLI:



apt update

apt install unzip curl -y



curl "https://awscli.amazonaws.com/awscli-exe-linux-x86\_64.zip" -o "awscliv2.zip"



unzip awscliv2.zip



./aws/install



Verify:



aws --version

STEP 4 — Configure kubectl Inside Jenkins Container



Run:



curl -LO "https://dl.k8s.io/release/v1.30.0/bin/linux/amd64/kubectl"



install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl



Verify:



kubectl version --client

STEP 5 — Configure AWS Credentials in Jenkins



Jenkins:



Manage Jenkins

→ Credentials

→ System

→ Global credentials

→ Add Credentials



Choose:



Kind → AWS Credentials



Add:



Access Key

Secret Key



ID:



aws-creds

STEP 6 — Create GitHub Repository



Push:



backend

frontend

Dockerfiles

k8s YAML

Jenkinsfile



to GitHub.



STEP 7 — Backend Dockerfile



Your backend Dockerfile should be:



FROM python:3.12-slim



WORKDIR /app



RUN apt-get update \&\& apt-get install -y \\

&#x20;   gcc \\

&#x20;   default-libmysqlclient-dev \\

&#x20;   pkg-config



COPY requirements.txt .



RUN pip install --upgrade pip

RUN pip install -r requirements.txt



COPY . .



EXPOSE 8000



CMD \["sh", "-c", "python manage.py migrate \&\& gunicorn backend.wsgi:application --bind 0.0.0.0:8000"]

STEP 8 — Frontend Dockerfile



React frontend:



FROM node:20-alpine as build



WORKDIR /app



COPY package\*.json ./



RUN npm install



COPY . .



RUN npm run build



FROM nginx:alpine



COPY --from=build /app/dist /usr/share/nginx/html



EXPOSE 80

STEP 9 — Create Kubernetes YAML Files



We will create:



backend deployment

frontend deployment

services

ingress



next.



STEP 10 — Create ECR Login



Inside Jenkins container:



aws ecr get-login-password --region ap-south-1

IMPORTANT NEXT



Now tell me:



GitHub repository created or not

backend folder structure

frontend folder structure



Then I’ll generate:



Kubernetes YAML

Jenkinsfile

Full CI/CD pipeline professionally.



61236203509c4221a4a13f91510c8f78



ubuntu@ip-10-0-1-11:\~$ ssh -i C:\\Users\\ADMIN\\.ssh\\packers-movers-key ubuntu@3.110.159.239

Warning: Identity file C:UsersADMIN.sshpackers-movers-key not accessible: No such file or directory.



You are already inside the Ubuntu Jenkins server. You don’t need to SSH again from there.



That command failed because Windows path works only from your Windows laptop, not inside Ubuntu.



Now run this inside current Ubuntu terminal:



sudo docker exec -u root -it jenkins bash



Then inside Jenkins container run:



apt update

apt install docker.io unzip curl -y

docker --version



To come out from Jenkins container later:



exit



**Use SSH command only from your Windows PowerShell/CMD, not from Ubuntu:**



ssh -i C:\\Users\\ADMIN\\.ssh\\packers-movers-key ubuntu@3.110.159.239




docker build -t packers-backend ./backend

docker build -t packers-frontend ./frontend





Push Both Images to AWS ECR

STEP 1 — Login to ECR
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin 585008079552.dkr.ecr.ap-south-1.amazonaws.com

STEP 2 — Tag Backend
docker tag packers-backend:latest 585008079552.dkr.ecr.ap-south-1.amazonaws.com/packers-movers-backend:latest

STEP 3 — Push Backend
docker push 585008079552.dkr.ecr.ap-south-1.amazonaws.com/packers-movers-backend:latest


STEP 4 — Tag Frontend
docker tag packers-frontend:latest 585008079552.dkr.ecr.ap-south-1.amazonaws.com/packers-movers-frontend:latest

STEP 5 — Push Frontend
docker push 585008079552.dkr.ecr.ap-south-1.amazonaws.com/packers-movers-frontend:latest



k8s/
├── namespace.yaml
├── secret.yaml
├── backend-deployment.yaml
├── backend-service.yaml
├── frontend-deployment.yaml
├── frontend-service.yaml
└── ingress.yaml


kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/frontend-service.yaml


VERIFY
kubectl get pods -n packers-movers

Then:

kubectl get svc -n packers-movers
































































