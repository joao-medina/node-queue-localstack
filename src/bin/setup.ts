import {
  createSqsClient,
  getSqsConfigFromEnv,
} from "../adapters/infrastructure/sqs/sqs-client.js";
import { SqsQueueAdmin } from "../adapters/infrastructure/sqs/SqsQueueAdmin.js";

async function main() {
  const config = getSqsConfigFromEnv();
  const queueAdmin = new SqsQueueAdmin(createSqsClient(config));

  console.log(`Creating queue "${config.queueName}" on ${config.endpoint} (${config.region})`);

  const queue = await queueAdmin.createQueue({
    name: config.queueName,
    visibilityTimeoutSeconds: 30,
  });

  console.log("Queue ready");
  console.log(`QueueUrl: ${queue.url}`);
  console.log(`QueueArn: ${queue.arn}`);
  console.log(`VisibilityTimeout: ${queue.visibilityTimeoutSeconds}s`);
}

main().catch((error: unknown) => {
  console.error("Failed to create queue");
  console.error(error);
  process.exitCode = 1;
});
