import {
  DeleteMessageCommand,
  GetQueueUrlCommand,
  ReceiveMessageCommand,
  SendMessageCommand,
  type Message as SqsMessage,
  type SQSClient,
} from "@aws-sdk/client-sqs";

import type {
  MessageQueuePort,
  ReceivedQueueMessage,
  ReceiveMessagesOptions,
  SendMessageResult,
} from "../../../application/ports/MessageQueuePort.js";
import type { QueueMessage } from "../../../domain/entities/QueueMessage.js";

export class SqsMessageQueue implements MessageQueuePort {
  private queueUrl?: string;

  constructor(
    private readonly sqs: SQSClient,
    private readonly queueName: string,
  ) {}

  async send(message: QueueMessage): Promise<SendMessageResult> {
    const queueUrl = await this.getQueueUrl();
    const result = await this.sqs.send(
      new SendMessageCommand({
        QueueUrl: queueUrl,
        MessageBody: JSON.stringify(message),
      }),
    );

    const sendResult: SendMessageResult = {};
    if (result.MessageId) {
      sendResult.messageId = result.MessageId;
    }

    return sendResult;
  }

  async receive(options: ReceiveMessagesOptions = {}): Promise<ReceivedQueueMessage[]> {
    const queueUrl = await this.getQueueUrl();
    const result = await this.sqs.send(
      new ReceiveMessageCommand({
        QueueUrl: queueUrl,
        MaxNumberOfMessages: options.maxMessages ?? 1,
        WaitTimeSeconds: options.waitTimeSeconds ?? 5,
        VisibilityTimeout: options.visibilityTimeoutSeconds ?? 30,
      }),
    );

    return (result.Messages ?? []).map((message) => this.toReceivedQueueMessage(message));
  }

  async delete(receiptHandle: string): Promise<void> {
    const queueUrl = await this.getQueueUrl();

    await this.sqs.send(
      new DeleteMessageCommand({
        QueueUrl: queueUrl,
        ReceiptHandle: receiptHandle,
      }),
    );
  }

  private async getQueueUrl(): Promise<string> {
    if (this.queueUrl) {
      return this.queueUrl;
    }

    const { QueueUrl } = await this.sqs.send(
      new GetQueueUrlCommand({
        QueueName: this.queueName,
      }),
    );

    if (!QueueUrl) {
      throw new Error(`LocalStack did not return a queue URL for "${this.queueName}"`);
    }

    this.queueUrl = QueueUrl;
    return QueueUrl;
  }

  private toReceivedQueueMessage(message: SqsMessage): ReceivedQueueMessage {
    if (!message.ReceiptHandle) {
      throw new Error("Received an SQS message without a receipt handle");
    }

    if (!message.Body) {
      throw new Error("Received an SQS message without a body");
    }

    return {
      message: JSON.parse(message.Body) as QueueMessage,
      receiptHandle: message.ReceiptHandle,
      ...(message.MessageId ? { messageId: message.MessageId } : {}),
    };
  }
}
