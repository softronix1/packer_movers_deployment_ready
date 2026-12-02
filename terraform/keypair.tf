# 1. Generate an SSH key pair for the Jenkins server.
resource "tls_private_key" "jenkins" {
  algorithm = "ED25519"
}

# 2. Register the public half with AWS EC2.
resource "aws_key_pair" "jenkins_key" {
  key_name   = "${var.project_name}-jenkins-key"
  public_key = tls_private_key.jenkins.public_key_openssh
}

# 3. Save the private half on the Ubuntu machine running Terraform.
resource "local_sensitive_file" "jenkins_private_key" {
  filename        = pathexpand("~/.ssh/${var.project_name}-jenkins-key")
  content         = tls_private_key.jenkins.private_key_openssh
  file_permission = "0600"
}