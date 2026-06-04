import "dotenv/config";

import { deleteMessage } from "../application/useCases/deleteMessage.js";
import { receiveMessages } from "../application/useCases/receiveMessages.js";
import {
  createSqsClient,
  getSqsConfigFromEnv,
} from "../adapters/infrastructure/sqs/sqs-client.js";
import { SqsMessageQueue } from "../adapters/infrastructure/sqs/SqsMessageQueue.js";
import type { QueueMessage } from "../domain/entities/QueueMessage.js";

async function main() {
  const config = getSqsConfigFromEnv();
  const messageQueue = new SqsMessageQueue(createSqsClient(config), config.queueName);

  console.log(`Receiving messages from queue "${config.queueName}"`);

  const messages = await receiveMessages(messageQueue, {
    maxMessages: readPositiveNumberFromEnv("WORKER_MAX_MESSAGES", 1),
    waitTimeSeconds: readPositiveNumberFromEnv("WORKER_WAIT_TIME_SECONDS", 5),
    visibilityTimeoutSeconds: readPositiveNumberFromEnv("WORKER_VISIBILITY_TIMEOUT_SECONDS", 30),
  });

  if (!messages.length) {
    console.log("No messages received");
    return;
  }

  for (const receivedMessage of messages) {
    const { message, receiptHandle } = receivedMessage;

    console.log(`Message received: ${message.id} (${message.event})`);
    console.log(message);

    try {
      await processMessage(message);
      await deleteMessage(messageQueue, receiptHandle);
      console.log(`Message deleted: ${message.id}`);
    } catch (error: unknown) {
      console.error(`Message processing failed: ${message.id}`);
      console.error(error);
      console.error("Message was not deleted and will return to the queue after visibility timeout");
    }
  }
}

async function processMessage(message: QueueMessage): Promise<void> {
  console.log(`Processing message: ${message.id}`);

  if (shouldSimulateFailure()) {
    throw new Error("Simulated processing failure");
  }

  console.log(`Message processed: ${message.id}`);
}

function shouldSimulateFailure(): boolean {
  return process.env.SIMULATE_FAILURE === "1" || process.env.SIMULATE_FAILURE === "true";
}

function readPositiveNumberFromEnv(name: string, defaultValue: number): number {
  const value = process.env[name];

  if (!value) {
    return defaultValue;
  }

  const parsedValue = Number(value);

  if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
    return defaultValue;
  }

  return parsedValue;
}

main().catch((error: unknown) => {
  console.error("Worker failed");
  console.error(error);
  process.exitCode = 1;
});
