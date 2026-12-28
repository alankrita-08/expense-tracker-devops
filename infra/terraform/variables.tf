variable "aws_region" {
  type        = string
  default     = "ap-south-1"
  description = "AWS region for the Expense Tracker host"
}

variable "project_name" {
  type        = string
  default     = "expense-tracker"
}

variable "instance_type" {
  type        = string
  default     = "t3.micro"
  description = "EC2 instance type for Docker/Compose 3-tier stack"
}

variable "key_name" {
  type        = string
  description = "Existing EC2 Key Pair name in ap-south-1"
}

variable "allowed_ssh_cidr" {
  type        = string
  description = "Your public IP in CIDR format, e.g. 203.0.113.10/32"
}
