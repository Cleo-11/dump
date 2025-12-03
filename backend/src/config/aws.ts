import { SecretsManagerClient } from '@aws-sdk/client-secrets-manager';
import { S3Client } from '@aws-sdk/client-s3';
import { SQSClient } from '@aws-sdk/client-sqs';
import env from './env';

export const secretsManagerClient = new SecretsManagerClient({ region: env.AWS_REGION });
export const s3Client = new S3Client({ region: env.AWS_REGION });
export const sqsClient = new SQSClient({ region: env.AWS_REGION });

// Placeholder helpers
export async function getSecret(_name: string) {
  // Placeholder - use secretsManagerClient to fetch secrets in production
  return null;
}

export default {
  secretsManagerClient,
  s3Client,
  sqsClient,
  getSecret
};
