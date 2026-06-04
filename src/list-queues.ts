import { ListQueuesCommand } from "@aws-sdk/client-sqs";

import { awsEndpoint, sqs } from "./sqs-client.js";

async function listQueues() {
  console.log(`Listing queues on ${awsEndpoint}`);

  const { QueueUrls } = await sqs.send(new ListQueuesCommand({}));

  if (!QueueUrls?.length) {
    console.log("No queues found");
    return;
  }

  for (const queueUrl of QueueUrls) {
    console.log(queueUrl);
  }
}

listQueues().catch((error: unknown) => {
  console.error("Failed to list queues");
  console.error(error);
  process.exitCode = 1;
});
