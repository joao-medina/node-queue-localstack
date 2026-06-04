import "dotenv/config";

import { randomUUID } from "node:crypto";

import { sendMessage } from "../application/useCases/sendMessage.js";
import {
  createSqsClient,
  getSqsConfigFromEnv,
} from "../adapters/infrastructure/sqs/sqs-client.js";
import { SqsMessageQueue } from "../adapters/infrastructure/sqs/SqsMessageQueue.js";
import type { QueueMessage } from "../domain/entities/QueueMessage.js";

async function main() {
  const config = getSqsConfigFromEnv();
  const messageQueue = new SqsMessageQueue(createSqsClient(config), config.queueName);
  const message: QueueMessage = {
    id: randomUUID(),
    event: "UserCreated",
    createdAt: new Date().toISOString(),
    payload: {
      name: process.env.USER_NAME ?? "Ada Lovelace",
      email: process.env.USER_EMAIL ?? "ada@example.com",
    },
  };

  console.log(`Sending message "${message.id}" to queue "${config.queueName}"`);
  console.log(message);

  const result = await sendMessage(messageQueue, message);

  console.log("Message sent");
  if (result.messageId) {
    console.log(`SqsMessageId: ${result.messageId}`);
  }
}

main().catch((error: unknown) => {
  console.error("Failed to send message");
  console.error(error);
  process.exitCode = 1;
});
