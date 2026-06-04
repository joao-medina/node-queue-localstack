import {
  createSqsClient,
  getSqsConfigFromEnv,
} from "../adapters/infrastructure/sqs/sqs-client.js";
import { SqsQueueAdmin } from "../adapters/infrastructure/sqs/SqsQueueAdmin.js";

async function main() {
  const config = getSqsConfigFromEnv();
  const queueAdmin = new SqsQueueAdmin(createSqsClient(config));

  console.log(`Listing queues on ${config.endpoint}`);

  const queueUrls = await queueAdmin.listQueues();

  if (!queueUrls.length) {
    console.log("No queues found");
    return;
  }

  for (const queueUrl of queueUrls) {
    console.log(queueUrl);
  }
}

main().catch((error: unknown) => {
  console.error("Failed to list queues");
  console.error(error);
  process.exitCode = 1;
});
