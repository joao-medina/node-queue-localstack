# SQS LocalStack Study Project

A Node.js and TypeScript study project for learning AWS SQS concepts locally with LocalStack.

The current phase focuses on SQS queue administration:

* Start LocalStack locally.
* Configure the AWS SDK v3 with fake credentials.
* Create an SQS queue.
* List available SQS queues.
* Delete an SQS queue.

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

Delete the queue:

```bash
npm run queue:delete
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
src/
├── adapters/
│   └── infrastructure/
│       └── sqs/
│           ├── SqsQueueAdmin.ts
│           └── sqs-client.ts
├── bin/
│   ├── delete-queue.ts
│   ├── list-queues.ts
│   └── setup.ts
└── domain/
    └── entities/
        └── QueueMessage.ts
```

### Responsibilities

`src/bin/`

Command-line entry points used by npm scripts. These files print output, handle process errors, and call infrastructure setup code.

`src/adapters/infrastructure/sqs/`

AWS SDK v3 integration with LocalStack. Queue administration code lives here because create/list/delete queue operations are infrastructure setup, not business rules.

`src/domain/`

Domain types that are independent from AWS SDK details. The message entity follows the expected project message shape.

`src/application/`

Not created yet. This layer should be added when the project has real business flows, such as sending domain events, consuming messages, idempotent processing, retries, and DLQ handling.
