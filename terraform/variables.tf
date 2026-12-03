variable "aws_region" {
  default = "ap-southeast-2"
}

variable "project_name" {
  default = "packers-movers"
}

variable "vpc_cidr" {
  default = "10.0.0.0/16"
}

variable "my_ip" {
  description = "203.192.225.192/32"  
}

variable "db_name" {
  default = "pack_move_db"
}

variable "db_username" {
  default = "admin"
}

variable "db_password" {
  sensitive = true
}

variable "jenkins_instance_type" {
  type = string
}

variable "eks_node_instance_type" {
  type = string
}