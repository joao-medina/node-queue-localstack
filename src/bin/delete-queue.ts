import {
  createSqsClient,
  getSqsConfigFromEnv,
} from "../adapters/infrastructure/sqs/sqs-client.js";
import { SqsQueueAdmin } from "../adapters/infrastructure/sqs/SqsQueueAdmin.js";

async function main() {
  const config = getSqsConfigFromEnv();
  const queueAdmin = new SqsQueueAdmin(createSqsClient(config));

  const result = await queueAdmin.deleteQueue(config.queueName);

  if (!result.deleted) {
    console.log(`Queue does not exist: ${config.queueName}`);
    return;
  }

  console.log(`Queue deleted: ${config.queueName}`);
  console.log(`QueueUrl: ${result.queueUrl}`);
}

main().catch((error: unknown) => {
  console.error("Failed to delete queue");
  console.error(error);
  process.exitCode = 1;
});
