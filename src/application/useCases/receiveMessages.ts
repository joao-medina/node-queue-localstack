import type {
  MessageQueuePort,
  ReceivedQueueMessage,
  ReceiveMessagesOptions,
} from "../ports/MessageQueuePort.js";

export async function receiveMessages(
  messageQueue: MessageQueuePort,
  options?: ReceiveMessagesOptions,
): Promise<ReceivedQueueMessage[]> {
  return messageQueue.receive(options);
}
