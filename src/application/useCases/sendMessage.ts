import type { MessageQueuePort, SendMessageResult } from "../ports/MessageQueuePort.js";
import type { QueueMessage } from "../../domain/entities/QueueMessage.js";

export async function sendMessage(
  messageQueue: MessageQueuePort,
  message: QueueMessage,
): Promise<SendMessageResult> {
  return messageQueue.send(message);
}
