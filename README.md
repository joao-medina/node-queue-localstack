# SQS LocalStack Study Project

A Node.js and TypeScript study project for learning AWS SQS concepts locally with LocalStack.

The current phase focuses on basic SQS queue processing:

* Start LocalStack locally.
* Configure the AWS SDK v3 with fake credentials.
* Create an SQS queue.
* Send a `UserCreated` message with a producer.
* Receive and process the message with a worker.
* Delete the message only after successful processing.

No AWS CLI login or real AWS account is required.

## Stack

* Node.js
* TypeScript
* AWS SDK v3
* Docker
* Docker Compose
* LocalStack

## Environment Variables

Create a local `.env` from the default values if needed:

```bash
cp .env.default .env
```

Expected values:

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
AWS_ENDPOINT=http://localhost:4566
QUEUE_NAME=study-queue
```

These are fake credentials used only by LocalStack.
The npm scripts load `.env` automatically through `dotenv`.

Optional worker variables:

```env
WORKER_MAX_MESSAGES=1
WORKER_WAIT_TIME_SECONDS=5
WORKER_VISIBILITY_TIMEOUT_SECONDS=30
SIMULATE_FAILURE=false
```

Optional producer payload variables:

```env
USER_NAME=Ada Lovelace
USER_EMAIL=ada@example.com
```

## How To Run

Install dependencies:

```bash
npm install
```

Start LocalStack:

```bash
docker compose up -d
```

Create the queue:

```bash
npm run queue:setup
```

List queues:

```bash
npm run queue:list
```

Send a message:

```bash
npm run producer
```

Receive and process messages:

```bash
npm run worker
```

Delete the queue:

```bash
npm run queue:delete
```

Run the full queue E2E flow:

```bash
npm run queue:e2e
```

Stop LocalStack:

```bash
docker compose down
```

Run the TypeScript check:

```bash
npm run check
```

## Folder Structure

```text
scripts/
└── queue.e2e.sh

src/
├── adapters/
│   └── infrastructure/
│       └── sqs/
│           ├── SqsMessageQueue.ts
│           ├── SqsQueueAdmin.ts
│           └── sqs-client.ts
├── application/
│   ├── ports/
│   │   └── MessageQueuePort.ts
│   └── useCases/
│       ├── deleteMessage.ts
│       ├── receiveMessages.ts
│       └── sendMessage.ts
├── bin/
│   ├── delete-queue.ts
│   ├── list-queues.ts
│   ├── producer.ts
│   ├── setup.ts
│   └── worker.ts
└── domain/
    └── entities/
        └── QueueMessage.ts
```

### Responsibilities

`src/bin/`

Command-line entry points used by npm scripts. These files print output, handle process errors, and compose use cases with infrastructure adapters.

`src/adapters/infrastructure/sqs/`

AWS SDK v3 integration with LocalStack.
`SqsQueueAdmin` handles infrastructure setup such as create/list/delete queue.
`SqsMessageQueue` implements the application message queue port using SQS.

`src/application/`

Application ports and use cases for runtime message operations. This layer depends on domain types and interfaces, not AWS SDK details.

`src/domain/`

Domain types that are independent from AWS SDK details. The message entity follows the expected project message shape.
