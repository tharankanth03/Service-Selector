terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# Example: A template for generating user applications to host on S3/CloudFront and EC2
resource "aws_s3_bucket" "webapp_bucket" {
  bucket = var.project_bucket_name
}

resource "aws_s3_bucket_public_access_block" "webapp_bucket_public_access" {
  bucket = aws_s3_bucket.webapp_bucket.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_website_configuration" "webapp_bucket_website" {
  bucket = aws_s3_bucket.webapp_bucket.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html"
  }
}

# Standard EC2 Instance for the Backend API of the user's generated app
resource "aws_instance" "backend_server" {
  ami           = "ami-0c7217cdde317cfec" # Amazon Linux 2 AMI
  instance_type = "t2.micro" # Free Tier eligible

  tags = {
    Name        = "${var.project_name}-backend"
    Environment = "Production"
  }
}
