import type { MessageQueuePort } from "../ports/MessageQueuePort.js";

export async function deleteMessage(
  messageQueue: MessageQueuePort,
  receiptHandle: string,
): Promise<void> {
  await messageQueue.delete(receiptHandle);
}
