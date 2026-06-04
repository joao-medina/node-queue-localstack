export type QueueMessage<TPayload extends Record<string, unknown> = Record<string, unknown>> = {
  id: string;
  event: string;
  createdAt: string;
  payload: TPayload;
};
