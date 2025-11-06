#!/bin/bash

# ==============================================================================
# AWS TEARDOWN SCRIPT ("Kill Script") for ReparaYa
#
# WARNING: THIS IS A DESTRUCTIVE SCRIPT.
# It is designed to terminate and delete AWS resources to control costs in
# non-production environments (e.g., dev, staging, CI).
#
# DO NOT run this script on a production environment.
#
# Usage:
# 1. Ensure you have the AWS CLI installed and configured with credentials.
# 2. Fill in the placeholder variables below.
# 3. Make the script executable: `chmod +x aws_teardown.sh`
# 4. Run the script: `./aws_teardown.sh`
# ==============================================================================

# --- Configuration ---
# Set your specific resource identifiers here.
# Using tags is highly recommended for easier cleanup.

# Tag used to identify resources for this environment (e.g., "staging", "ci-build-123")
# Assumes you tag your resources with a key like 'Environment'
ENVIRONMENT_TAG_KEY="Environment"
ENVIRONMENT_TAG_VALUE="staging" # <-- !! FILL THIS IN

# Specific IDs (if not using tags)
DB_INSTANCE_ID="reparaya-staging-db"    # <-- !! FILL THIS IN
S3_SERVICE_BUCKET="reparaya-service-photos-staging" # <-- !! FILL THIS IN
CLOUDWATCH_LOG_GROUP="/aws/ec2/reparaya-staging"    # <-- !! FILL THIS IN

# Scaling Resource Names (Must match aws_scaling_setup.sh)
ASG_NAME="reparaya-staging-asg"
LAUNCH_TEMPLATE_NAME="reparaya-staging-lt"
ALB_NAME="reparaya-staging-alb"
TARGET_GROUP_NAME="reparaya-staging-tg"

# AWS Region
REGION="us-east-1"

echo "--- STARTING TEARDOWN FOR ENVIRONMENT: $ENVIRONMENT_TAG_VALUE ---"
echo "--- REGION: $REGION ---"
echo "--- WARNING: This is destructive. Sleeping 5 seconds... ---"
sleep 5

# --- 1. Delete Auto Scaling Group ---
echo "Finding and deleting Auto Scaling Group: $ASG_NAME..."
aws autoscaling delete-auto-scaling-group \
  --region $REGION \
  --auto-scaling-group-name $ASG_NAME \
  --force-delete

if [ $? -eq 0 ]; then
  echo "Waiting for ASG to be deleted..."
  # Note: There isn't a simple "wait" for ASG deletion.
  # We rely on --force-delete to terminate instances.
  # Add a sleep to allow resources to detach.
  sleep 60
  echo "ASG $ASG_NAME deleted."
else
  echo "Failed to delete ASG (or it didn't exist)."
fi

# --- 2. Delete Application Load Balancer (ALB) ---
echo "Finding ALB ARN for: $ALB_NAME..."
ALB_ARN=$(aws elbv2 describe-load-balancers \
  --region $REGION \
  --names $ALB_NAME \
  --query "LoadBalancers[0].LoadBalancerArn" \
  --output text)

if [ "$ALB_ARN" != "None" ] && [ -n "$ALB_ARN" ]; then
  echo "Deleting ALB: $ALB_ARN"
  aws elbv2 delete-load-balancer \
    --region $REGION \
    --load-balancer-arn $ALB_ARN
  
  echo "Waiting for ALB to be deleted..."
  aws elbv2 wait load-balancer-deleted \
    --region $REGION \
    --load-balancer-arns $ALB_ARN
  echo "ALB deleted."
else
  echo "No ALB found with name $ALB_NAME."
fi

# --- 3. Delete Target Group ---
echo "Finding Target Group ARN for: $TARGET_GROUP_NAME..."
TARGET_GROUP_ARN=$(aws elbv2 describe-target-groups \
  --region $REGION \
  --names $TARGET_GROUP_NAME \
  --query "TargetGroups[0].TargetGroupArn" \
  --output text)

if [ "$TARGET_GROUP_ARN" != "None" ] && [ -n "$TARGET_GROUP_ARN" ]; then
  echo "Deleting Target Group: $TARGET_GROUP_ARN"
  aws elbv2 delete-target-group \
    --region $REGION \
    --target-group-arn $TARGET_GROUP_ARN
  echo "Target Group deleted."
else
  echo "No Target Group found with name $TARGET_GROUP_NAME."
fi

# --- 4. Delete Launch Template ---
echo "Deleting Launch Template: $LAUNCH_TEMPLATE_NAME..."
aws ec2 delete-launch-template \
  --region $REGION \
  --launch-template-name $LAUNCH_TEMPLATE_NAME

if [ $? -eq 0 ]; then
  echo "Launch Template deleted."
else
  echo "Failed to delete Launch Template (or it didn't exist)."
fi

# --- 5. Terminate remaining untagged/non-ASG EC2 Instances ---
echo "Finding and terminating *stray* EC2 instances with tag ${ENVIRONMENT_TAG_KEY}=${ENVIRONMENT_TAG_VALUE}..."
INSTANCE_IDS=$(aws ec2 describe-instances \
  --region $REGION \
  --filters "Name=tag:${ENVIRONMENT_TAG_KEY},Values=${ENVIRONMENT_TAG_VALUE}" "Name=instance-state-name,Values=running,pending" \
  --query "Reservations[].Instances[].InstanceId" \
  --output text)

if [ -z "$INSTANCE_IDS" ]; then
  echo "No *stray* running EC2 instances found with tag."
else
  echo "Terminating stray instances: $INSTANCE_IDS"
  aws ec2 terminate-instances \
    --region $REGION \
    --instance-ids $INSTANCE_IDS
  
  echo "Waiting for stray instances to terminate..."
  aws ec2 wait instance-terminated \
    --region $REGION \
    --instance-ids $INSTANCE_IDS
  echo "Stray EC2 instances terminated."
fi

# --- 6. Delete RDS Database Instance ---
# WARNING: This deletes the database and skips the final snapshot.
echo "Deleting RDS instance: $DB_INSTANCE_ID (skipping final snapshot)..."
aws rds delete-db-instance \
  --region $REGION \
  --db-instance-identifier $DB_INSTANCE_ID \
  --skip-final-snapshot \
  --delete-automated-backups \
  --no-cli-pager

if [ $? -eq 0 ]; then
  echo "Waiting for RDS instance to be deleted..."
  aws rds wait db-instance-deleted \
    --region $REGION \
    --db-instance-identifier $DB_INSTANCE_ID
  echo "RDS instance deleted."
else
  echo "Failed to delete RDS instance (or it didn't exist)."
fi

# --- 7. Empty and Delete S3 Bucket ---
# WARNING: This forcefully removes all contents of the bucket.
echo "Emptying S3 bucket: $S3_SERVICE_BUCKET..."
aws s3 rm s3://$S3_SERVICE_BUCKET --recursive

if [ $? -eq 0 ]; then
  echo "Bucket emptied. Deleting S3 bucket: $S3_SERVICE_BUCKET..."
  aws s3api delete-bucket \
    --region $REGION \
    --bucket $S3_SERVICE_BUCKET
  echo "S3 bucket deleted."
else
  echo "Failed to empty S3 bucket (or it didn't exist)."
fi

# --- 8. Delete CloudWatch Log Group ---
echo "Deleting CloudWatch log group: $CLOUDWATCH_LOG_GROUP..."
aws logs delete-log-group \
  --region $REGION \
  --log-group-name $CLOUDWATCH_LOG_GROUP

if [ $? -eq 0 ]; then
  echo "CloudWatch log group deleted."
else
  echo "Failed to delete CloudWatch log group (or it didn't exist)."
fi

echo "--- TEARDOWN SCRIPT COMPLETE ---"

