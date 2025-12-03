# AWS ECS Deployment Guide

This guide walks through deploying the Dump backend to AWS ECS Fargate.

## Prerequisites

- AWS CLI installed and configured
- Docker installed
- An AWS account with permissions for ECR, ECS, RDS, VPC, IAM

## Step 1: Create RDS PostgreSQL Instance

1. Go to AWS RDS Console
2. Create a PostgreSQL database (version 14+)
3. Choose production or dev/test template
4. Configure VPC, security groups (allow inbound on port 5432 from ECS tasks)
5. Note the endpoint, username, password

## Step 2: Store Secrets in AWS Secrets Manager (optional)

Store sensitive env vars in Secrets Manager:

```bash
aws secretsmanager create-secret \
  --name dump/backend/env \
  --secret-string '{
    "DATABASE_URL":"postgresql://...",
    "SPOTIFY_CLIENT_ID":"...",
    "SPOTIFY_CLIENT_SECRET":"...",
    "JWT_SECRET":"...",
    "TOKEN_ENCRYPTION_KEY":"..."
  }'
```

## Step 3: Build and Push Docker Image to ECR

1. Create ECR repository:

```bash
aws ecr create-repository --repository-name dump-backend --region ap-south-1
```

2. Authenticate Docker to ECR:

```bash
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com
```

3. Build and tag the image:

```bash
cd backend
docker build -t dump-backend .
docker tag dump-backend:latest <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/dump-backend:latest
```

4. Push to ECR:

```bash
docker push <ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/dump-backend:latest
```

## Step 4: Create ECS Cluster

```bash
aws ecs create-cluster --cluster-name dump-cluster --region ap-south-1
```

## Step 5: Create Task Definition

Create a JSON file `task-definition.json`:

```json
{
  "family": "dump-backend",
  "networkMode": "awsvpc",
  "requiresCompatibilities": ["FARGATE"],
  "cpu": "512",
  "memory": "1024",
  "executionRoleArn": "arn:aws:iam::<ACCOUNT_ID>:role/ecsTaskExecutionRole",
  "containerDefinitions": [
    {
      "name": "dump-backend",
      "image": "<ACCOUNT_ID>.dkr.ecr.ap-south-1.amazonaws.com/dump-backend:latest",
      "essential": true,
      "portMappings": [
        {
          "containerPort": 8000,
          "protocol": "tcp"
        }
      ],
      "environment": [
        { "name": "PORT", "value": "8000" },
        { "name": "AWS_REGION", "value": "ap-south-1" }
      ],
      "secrets": [
        {
          "name": "DATABASE_URL",
          "valueFrom": "arn:aws:secretsmanager:ap-south-1:<ACCOUNT_ID>:secret:dump/backend/env:DATABASE_URL::"
        },
        {
          "name": "SPOTIFY_CLIENT_ID",
          "valueFrom": "arn:aws:secretsmanager:ap-south-1:<ACCOUNT_ID>:secret:dump/backend/env:SPOTIFY_CLIENT_ID::"
        },
        {
          "name": "SPOTIFY_CLIENT_SECRET",
          "valueFrom": "arn:aws:secretsmanager:ap-south-1:<ACCOUNT_ID>:secret:dump/backend/env:SPOTIFY_CLIENT_SECRET::"
        },
        {
          "name": "JWT_SECRET",
          "valueFrom": "arn:aws:secretsmanager:ap-south-1:<ACCOUNT_ID>:secret:dump/backend/env:JWT_SECRET::"
        },
        {
          "name": "TOKEN_ENCRYPTION_KEY",
          "valueFrom": "arn:aws:secretsmanager:ap-south-1:<ACCOUNT_ID>:secret:dump/backend/env:TOKEN_ENCRYPTION_KEY::"
        }
      ],
      "logConfiguration": {
        "logDriver": "awslogs",
        "options": {
          "awslogs-group": "/ecs/dump-backend",
          "awslogs-region": "ap-south-1",
          "awslogs-stream-prefix": "ecs"
        }
      }
    }
  ]
}
```

Register the task definition:

```bash
aws ecs register-task-definition --cli-input-json file://task-definition.json
```

## Step 6: Create Application Load Balancer (ALB)

1. Create an ALB in the AWS Console (or CLI)
2. Configure target group (port 8000, health check path `/`)
3. Configure listeners (HTTP 80 → target group)
4. Note the ALB DNS name

## Step 7: Create ECS Service

```bash
aws ecs create-service \
  --cluster dump-cluster \
  --service-name dump-backend-service \
  --task-definition dump-backend \
  --desired-count 1 \
  --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx,subnet-yyy],securityGroups=[sg-zzz],assignPublicIp=ENABLED}" \
  --load-balancers "targetGroupArn=arn:aws:elasticloadbalancing:ap-south-1:<ACCOUNT_ID>:targetgroup/dump-tg/xxx,containerName=dump-backend,containerPort=8000"
```

## Step 8: Run Prisma Migrations

Option 1: Run locally against RDS:

```bash
DATABASE_URL="postgresql://..." npx prisma migrate deploy
```

Option 2: SSH into ECS task or use ECS Exec to run migration inside the container.

## Step 9: Update DNS (Optional)

Point your domain to the ALB using Route 53 or your DNS provider.

## Done!

Your backend is now running on AWS ECS Fargate behind an ALB, connected to RDS PostgreSQL.
