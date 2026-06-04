import {
  CreateQueueCommand,
  DeleteQueueCommand,
  GetQueueAttributesCommand,
  GetQueueUrlCommand,
  ListQueuesCommand,
  QueueDoesNotExist,
  type SQSClient,
} from "@aws-sdk/client-sqs";

export type CreateQueueInput = {
  name: string;
  visibilityTimeoutSeconds: number;
};

export type QueueDetails = {
  name: string;
  url: string;
  arn?: string;
  visibilityTimeoutSeconds?: number;
};

export type DeleteQueueResult = {
  deleted: boolean;
  queueUrl?: string;
};

export class SqsQueueAdmin {
  constructor(private readonly sqs: SQSClient) {}

  async createQueue(input: CreateQueueInput): Promise<QueueDetails> {
    const { QueueUrl } = await this.sqs.send(
      new CreateQueueCommand({
        QueueName: input.name,
        Attributes: {
          VisibilityTimeout: String(input.visibilityTimeoutSeconds),
        },
      }),
    );

    if (!QueueUrl) {
      throw new Error(`LocalStack did not return a queue URL for "${input.name}"`);
    }

    const attributes = await this.sqs.send(
      new GetQueueAttributesCommand({
        QueueUrl,
        AttributeNames: ["QueueArn", "VisibilityTimeout"],
      }),
    );

    const queue: QueueDetails = {
      name: input.name,
      url: QueueUrl,
    };

    const queueArn = attributes.Attributes?.QueueArn;
    if (queueArn) {
      queue.arn = queueArn;
    }

    const visibilityTimeout = attributes.Attributes?.VisibilityTimeout;
    if (visibilityTimeout) {
      queue.visibilityTimeoutSeconds = Number(visibilityTimeout);
    }

    return queue;
  }

  async deleteQueue(name: string): Promise<DeleteQueueResult> {
    try {
      const { QueueUrl } = await this.sqs.send(
        new GetQueueUrlCommand({
          QueueName: name,
        }),
      );

      if (!QueueUrl) {
        throw new Error(`LocalStack did not return a queue URL for "${name}"`);
      }

      await this.sqs.send(
        new DeleteQueueCommand({
          QueueUrl,
        }),
      );

      return {
        deleted: true,
        queueUrl: QueueUrl,
      };
    } catch (error: unknown) {
      if (error instanceof QueueDoesNotExist) {
        return {
          deleted: false,
        };
      }

      throw error;
    }
  }

  async listQueues(): Promise<string[]> {
    const { QueueUrls } = await this.sqs.send(new ListQueuesCommand({}));

    return QueueUrls ?? [];
  }
}
