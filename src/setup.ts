import { CreateQueueCommand, GetQueueAttributesCommand } from "@aws-sdk/client-sqs";

import { awsEndpoint, awsRegion, queueName, sqs } from "./sqs-client.js";

async function createQueue() {
  console.log(`Creating queue "${queueName}" on ${awsEndpoint} (${awsRegion})`);

  const { QueueUrl } = await sqs.send(
    new CreateQueueCommand({
      QueueName: queueName,
      Attributes: {
        VisibilityTimeout: "30",
      },
    }),
  );

  if (!QueueUrl) {
    throw new Error(`LocalStack did not return a queue URL for "${queueName}"`);
  }

  const attributes = await sqs.send(
    new GetQueueAttributesCommand({
      QueueUrl,
      AttributeNames: ["QueueArn", "VisibilityTimeout"],
    }),
  );

  console.log("Queue ready");
  console.log(`QueueUrl: ${QueueUrl}`);
  console.log(`QueueArn: ${attributes.Attributes?.QueueArn}`);
  console.log(`VisibilityTimeout: ${attributes.Attributes?.VisibilityTimeout}s`);
}

createQueue().catch((error: unknown) => {
  console.error("Failed to create queue");
  console.error(error);
  process.exitCode = 1;
});
