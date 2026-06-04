export type QueueMessage<TPayload extends Record<string, unknown> = Record<string, unknown>> = {
  id: string;
  event: string;
  createdAt: string;
  payload: TPayload;
};

export function isQueueMessage(value: unknown): value is QueueMessage {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.event === "string" &&
    typeof value.createdAt === "string" &&
    isRecord(value.payload)
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
