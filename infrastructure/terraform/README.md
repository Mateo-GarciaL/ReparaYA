# ReparaYa Infrastructure

This directory contains Terraform configurations for provisioning AWS infrastructure.

## Structure

```
terraform/
├── main.tf              # Main configuration
├── modules/             # Reusable modules
│   ├── vpc/            # VPC, subnets, routing
│   ├── rds/            # PostgreSQL database
│   ├── redis/          # ElastiCache Redis
│   ├── s3/             # S3 buckets for photos
│   └── cloudwatch/     # Monitoring and logging
└── environments/        # Environment-specific variables
    ├── dev.tfvars
    ├── staging.tfvars
    └── production.tfvars
```

## Usage

### Initialize Terraform

```bash
cd infrastructure/terraform
terraform init
```

### Plan Infrastructure

```bash
terraform plan -var-file="environments/dev.tfvars"
```

### Apply Infrastructure

```bash
terraform apply -var-file="environments/dev.tfvars"
```

### Destroy Infrastructure

```bash
terraform destroy -var-file="environments/dev.tfvars"
```

## AWS Resources

This configuration provisions:

- **VPC**: Virtual Private Cloud with public and private subnets
- **RDS**: PostgreSQL database instance
- **ElastiCache**: Redis cluster for caching and hot storage
- **S3**: Buckets for profile and service photos
- **CloudWatch**: Logs, metrics, and alarms
- **ALB**: Application Load Balancer (for production)
- **ASG**: Auto Scaling Group (for production)

## Cost Control

For development and staging:
- Use smaller instance types (t3.micro, db.t3.micro)
- Use the teardown script to destroy resources when not in use
- Enable auto-shutdown for EC2 instances

## Security

- All sensitive data is stored in AWS Secrets Manager
- Database is in private subnets only
- Security groups restrict access appropriately
- S3 buckets use proper IAM policies
