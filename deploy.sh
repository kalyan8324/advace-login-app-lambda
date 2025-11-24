#!/bin/bash

# Configuration
BUCKET_NAME="my-login-app-frontend-$(date +%s)"
REGION="us-east-1"
LAMBDA_FUNC_NAME="LoginFunction"
TABLE_NAME="LoginRecords"

echo "Deploying to AWS Free Tier..."

# 1. Backend Deployment
echo "Building Backend..."
cd backend
npm install
npm run build
# Prune dev dependencies to keep zip small
npm prune --production
cd ..

echo "Zipping Backend..."
# Zip dist folder and node_modules
cd backend
zip -r ../function.zip dist node_modules package.json
cd ..

echo "Creating DynamoDB Table..."
aws dynamodb create-table \
    --table-name $TABLE_NAME \
    --attribute-definitions AttributeName=PK,AttributeType=S AttributeName=SK,AttributeType=S \
    --key-schema AttributeName=PK,KeyType=HASH AttributeName=SK,KeyType=RANGE \
    --billing-mode PAY_PER_REQUEST \
    --region $REGION

echo "Creating Lambda Function..."
# Note: You need an IAM role ARN here. Replace 'arn:aws:iam::...' with your actual role ARN.
# The role needs permissions for CloudWatch Logs and DynamoDB.
ROLE_ARN="arn:aws:iam::YOUR_ACCOUNT_ID:role/service-role/YOUR_LAMBDA_ROLE"

aws lambda create-function \
    --function-name $LAMBDA_FUNC_NAME \
    --runtime nodejs18.x \
    --handler dist/lambda.handler \
    --zip-file fileb://function.zip \
    --role $ROLE_ARN \
    --environment Variables={LOGIN_TABLE=$TABLE_NAME} \
    --region $REGION \
    --timeout 15

# 2. Frontend Deployment
echo "Building Frontend..."
cd frontend
npm install
npm run build
cd ..

echo "Creating S3 Bucket..."
aws s3 mb s3://$BUCKET_NAME --region $REGION

echo "Configuring S3 for Static Website..."
aws s3 website s3://$BUCKET_NAME --index-document index.html --error-document index.html

echo "Uploading Frontend..."
aws s3 sync frontend/dist s3://$BUCKET_NAME --acl public-read

echo "Deployment Complete!"
echo "Frontend URL: http://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"
