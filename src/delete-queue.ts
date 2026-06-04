import { DeleteQueueCommand, GetQueueUrlCommand, QueueDoesNotExist } from "@aws-sdk/client-sqs";

import { queueName, sqs } from "./sqs-client.js";

async function deleteQueue() {
  try {
    const { QueueUrl } = await sqs.send(
      new GetQueueUrlCommand({
        QueueName: queueName,
      }),
    );

    if (!QueueUrl) {
      throw new Error(`LocalStack did not return a queue URL for "${queueName}"`);
    }

    await sqs.send(
      new DeleteQueueCommand({
        QueueUrl,
      }),
    );

    console.log(`Queue deleted: ${queueName}`);
    console.log(`QueueUrl: ${QueueUrl}`);
  } catch (error: unknown) {
    if (error instanceof QueueDoesNotExist) {
      console.log(`Queue does not exist: ${queueName}`);
      return;
    }

    throw error;
  }
}

deleteQueue().catch((error: unknown) => {
  console.error("Failed to delete queue");
  console.error(error);
  process.exitCode = 1;
});
