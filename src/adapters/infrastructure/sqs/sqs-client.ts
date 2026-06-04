import "dotenv/config";

import { SQSClient } from "@aws-sdk/client-sqs";

export type SqsConfig = {
  region: string;
  endpoint: string;
  queueName: string;
  credentials: {
    accessKeyId: string;
    secretAccessKey: string;
  };
};

export function getSqsConfigFromEnv(): SqsConfig {
  return {
    region: process.env.AWS_REGION ?? "us-east-1",
    endpoint: process.env.AWS_ENDPOINT ?? "http://localhost:4566",
    queueName: process.env.QUEUE_NAME ?? "study-queue",
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "test",
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? "test",
    },
  };
}

export function createSqsClient(config: SqsConfig): SQSClient {
  return new SQSClient({
    region: config.region,
    endpoint: config.endpoint,
    credentials: config.credentials,
  });
}
