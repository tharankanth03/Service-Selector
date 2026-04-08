variable "aws_region" {
  description = "AWS region for the deployment"
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name of the generated project"
  type        = string
}

variable "project_bucket_name" {
  description = "Global unique bucket name for frontend hosting"
  type        = string
}
