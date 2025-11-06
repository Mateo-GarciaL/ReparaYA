#!/bin/bash

# ==============================================================================
# AWS SCALING SETUP SCRIPT ("Base Provisioning") for ReparaYa
#
# This script creates the "base" infrastructure for horizontal scaling:
# 1. Launch Template
# 2. Target Group
# 3. Application Load Balancer (ALB)
# 4. Auto Scaling Group (ASG)
#
# This is NOT a production-ready script. It is a template to be
# adapted into your Terraform or CI/CD workflow.
# It makes many assumptions about your VPC, subnets, and security groups.
#
# Usage:
# 1. Fill in ALL placeholder variables (e.g., <VPC_ID>, <SUBNET_ID_1>).
# 2. Make the script executable: `chmod +x aws_scaling_setup.sh`
# 3. Run the script: `./aws_scaling_setup.sh`
# ==============================================================================

# --- Configuration ---
# Set your specific resource identifiers here.
# These MUST match the variables in aws_teardown.sh

# Scaling Resource Names
ASG_NAME="reparaya-staging-asg"
LAUNCH_TEMPLATE_NAME="reparaya-staging-lt"
ALB_NAME="reparaya-staging-alb"
TARGET_GROUP_NAME="reparaya-staging-tg"

# Environment Tagging
ENVIRONMENT_TAG_KEY="Environment"
ENVIRONMENT_TAG_VALUE="staging"

# AWS Region
REGION="us-east-1"

# --- !! ALL PLACEHOLDERS MUST BE FILLED !! ---
VPC_ID="<vpc-123456789>"              # <-- FILL IN
SUBNET_ID_1="<subnet-11111111>"       # <-- FILL IN (Public subnet for ALB)
SUBNET_ID_2="<subnet-22222222>"       # <-- FILL IN (Public subnet for ALB)
PRIVATE_SUBNET_ID_1="<subnet-33333333>" # <-- FILL IN (Private subnet for EC2)
PRIVATE_SUBNET_ID_2="<subnet-44444444>" # <-- FILL IN (Private subnet for EC2)

# EC2 Instance Configuration
AMI_ID="<ami-0abcdef123456789>"       # <-- FILL IN (e.g., latest Amazon Linux 2 AMI)
INSTANCE_TYPE="t3.micro"
KEY_PAIR_NAME="<your-key-pair-name>" # <-- FILL IN
SECURITY_GROUP_ID="<sg-123456789>"   # <-- FILL IN (Security group for EC2 instances)
ALB_SECURITY_GROUP_ID="<sg-987654321>" # <-- FILL IN (Security group for ALB)
# ------------------------------------------------

echo "--- STARTING SCALING SETUP FOR ENVIRONMENT: $ENVIRONMENT_TAG_VALUE ---"
echo "--- REGION: $REGION ---"
sleep 3

# --- 1. Create Launch Template ---
# This template defines what the ASG will launch.
echo "Creating Launch Template: $LAUNCH_TEMPLATE_NAME..."
aws ec2 create-launch-template \
  --region $REGION \
  --launch-template-name $LAUNCH_TEMPLATE_NAME \
  --version-description "Initial staging template" \
  --launch-template-data '{
      "ImageId": "'$AMI_ID'",
      "InstanceType": "'$INSTANCE_TYPE'",
      "KeyName": "'$KEY_PAIR_NAME'",
      "SecurityGroupIds": ["'$SECURITY_GROUP_ID'"],
      "TagSpecifications": [
        {
          "ResourceType": "instance",
          "Tags": [
            {"Key": "Name", "Value": "'$ENVIRONMENT_TAG_VALUE'-instance"},
            {"Key": "'$ENVIRONMENT_TAG_KEY'", "Value": "'$ENVIRONMENT_TAG_VALUE'"}
          ]
        }
      ]
    }' \
  --tag-specifications "ResourceType=launch-template,Tags=[{Key=${ENVIRONMENT_TAG_KEY},Value=${ENVIRONMENT_TAG_VALUE}}]"

if [ $? -ne 0 ]; then
  echo "Failed to create Launch Template. Exiting."
  exit 1
fi
echo "Launch Template created."

# --- 2. Create Target Group ---
# The ALB forwards traffic to this group.
echo "Creating Target Group: $TARGET_GROUP_NAME..."
TARGET_GROUP_ARN=$(aws elbv2 create-target-group \
  --region $REGION \
  --name $TARGET_GROUP_NAME \
  --protocol HTTP \
  --port 80 \
  --vpc-id $VPC_ID \
  --health-check-path /health \
  --health-check-interval-seconds 30 \
  --health-check-timeout-seconds 5 \
  --healthy-threshold-count 2 \
  --unhealthy-threshold-count 2 \
  --target-type instance \
  --tags Key=$ENVIRONMENT_TAG_KEY,Value=$ENVIRONMENT_TAG_VALUE \
  --query "TargetGroups[0].TargetGroupArn" \
  --output text)

if [ $? -ne 0 ]; then
  echo "Failed to create Target Group. Exiting."
  exit 1
fi
echo "Target Group created: $TARGET_GROUP_ARN"

# --- 3. Create Application Load Balancer (ALB) ---
echo "Creating Application Load Balancer: $ALB_NAME..."
ALB_ARN=$(aws elbv2 create-load-balancer \
  --region $REGION \
  --name $ALB_NAME \
  --subnets $SUBNET_ID_1 $SUBNET_ID_2 \
  --security-groups $ALB_SECURITY_GROUP_ID \
  --scheme internet-facing \
  --type application \
  --tags Key=$ENVIRONMENT_TAG_KEY,Value=$ENVIRONMENT_TAG_VALUE \
  --query "LoadBalancers[0].LoadBalancerArn" \
  --output text)

if [ $? -ne 0 ]; then
  echo "Failed to create ALB. Exiting."
  exit 1
fi
echo "ALB created: $ALB_ARN. Waiting for it to become available..."
aws elbv2 wait load-balancer-available \
  --region $REGION \
  --load-balancer-arns $ALB_ARN
echo "ALB is available."

# --- 4. Create ALB Listener ---
# This listener forwards HTTP traffic on port 80 to the Target Group.
echo "Creating ALB Listener..."
aws elbv2 create-listener \
  --region $REGION \
  --load-balancer-arn $ALB_ARN \
  --protocol HTTP \
  --port 80 \
  --default-actions Type=forward,TargetGroupArn=$TARGET_GROUP_ARN
echo "Listener created."

# --- 5. Create Auto Scaling Group (ASG) ---
echo "Creating Auto Scaling Group: $ASG_NAME..."
aws autoscaling create-auto-scaling-group \
  --region $REGION \
  --auto-scaling-group-name $ASG_NAME \
  --launch-template "LaunchTemplateName=$LAUNCH_TEMPLATE_NAME,Version=\$Default" \
  --target-group-arns $TARGET_GROUP_ARN \
  --health-check-type ELB \
  --health-check-grace-period 300 \
  --min-size 1 \
  --max-size 1 \
  --desired-capacity 1 \
  --vpc-zone-identifier "$PRIVATE_SUBNET_ID_1,$PRIVATE_SUBNET_ID_2" \
  --tags "Key=$ENVIRONMENT_TAG_KEY,Value=$ENVIRONMENT_TAG_VALUE,PropagateAtLaunch=true" "Key=Name,Value=${ENVIRONMENT_TAG_VALUE}-asg,PropagateAtLaunch=true"
  
if [ $? -ne 0 ]; then
  echo "Failed to create ASG. Exiting."
  exit 1
fi

echo "Auto Scaling Group created."
echo "--- SCALING SETUP SCRIPT COMPLETE ---"
