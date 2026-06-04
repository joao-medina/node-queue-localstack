import { SQSClient } from "@aws-sdk/client-sqs";

export const awsRegion = process.env.AWS_REGION ?? "us-east-1";
export const awsEndpoint = process.env.AWS_ENDPOINT ?? "http://localhost:4566";
export const queueName = process.env.QUEUE_NAME ?? "study-queue";

export const sqs = new SQSClient({
  region: awsRegion,
  endpoint: awsEndpoint,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "test",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? "test",
  },
});
