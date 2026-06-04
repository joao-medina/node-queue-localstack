# SQS Study Project

A simple project for learning AWS SQS concepts locally using LocalStack.

## Goals

Learn:

* SQS fundamentals
* Producers and consumers
* Visibility Timeout
* Retries
* Dead Letter Queues (DLQ)
* SNS vs SQS
* Event-driven architecture

---

## Stack

* Node.js
* TypeScript
* LocalStack
* Docker
* AWS SDK v3

---

## Architecture

```text
Producer
   ↓
SQS Queue
   ↓
Consumer
```

Future:

```text
Producer
   ↓
SNS Topic
   ↓
 ├── SQS Email
 ├── SQS Billing
 └── SQS Analytics
```

---

## Running LocalStack

```bash
docker compose up -d
```

Stop:

```bash
docker compose down
```

---

## Environment Variables

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=test
AWS_SECRET_ACCESS_KEY=test
AWS_ENDPOINT=http://localhost:4566
QUEUE_NAME=study-queue
```

---

## Create a Queue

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

The queue setup uses the AWS SDK v3 with fake LocalStack credentials from `src/sqs-client.ts`.
No AWS CLI login or real AWS account is required.

---

## Project Structure

```text
src/
├── delete-queue.ts
├── list-queues.ts
├── setup.ts
└── sqs-client.ts
```

---

## Key Concepts

### Visibility Timeout

When a message is received, it becomes temporarily invisible.

If processing succeeds:

```text
Receive → Process → Delete
```

If processing fails:

```text
Receive → Error → Message Returns To Queue
```

---

### Dead Letter Queue (DLQ)

Messages that fail multiple times are moved to a separate queue for investigation.

```text
Main Queue
    ↓
Too Many Failures
    ↓
DLQ
```

---

### SQS vs SNS

**SQS**

One message → One consumer

```text
Producer → SQS → Consumer
```

**SNS**

One message → Multiple subscribers

```text
Producer → SNS
             ├── Service A
             ├── Service B
             └── Service C
```

**SNS + SQS**

```text
Producer
   ↓
SNS
   ↓
 ├── SQS A
 ├── SQS B
 └── SQS C
```

---

## Learning Roadmap

1. Create queues
2. Send messages
3. Consume messages
4. Understand Visibility Timeout
5. Implement retries
6. Configure DLQ
7. Add SNS
8. Build SNS + SQS fan-out

---

## Run

```bash
npm run queue:setup
```

```bash
npm run queue:list
```

```bash
npm run queue:delete
```

Expected flow:

```text
LocalStack Running
      ↓
Queue Created
      ↓
Queue Listed
      ↓
Queue Deleted
```
