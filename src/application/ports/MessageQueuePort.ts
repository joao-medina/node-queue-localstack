import type { QueueMessage } from "../../domain/entities/QueueMessage.js";

export type SendMessageResult = {
  messageId?: string;
};

export type ReceiveMessagesOptions = {
  maxMessages?: number;
  waitTimeSeconds?: number;
  visibilityTimeoutSeconds?: number;
};

export type ReceivedQueueMessage = {
  message: QueueMessage;
  receiptHandle: string;
  messageId?: string;
};

export interface MessageQueuePort {
  send(message: QueueMessage): Promise<SendMessageResult>;
  receive(options?: ReceiveMessagesOptions): Promise<ReceivedQueueMessage[]>;
  delete(receiptHandle: string): Promise<void>;
}
