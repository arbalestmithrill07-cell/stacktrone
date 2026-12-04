export type ChatMessage = { role: "user" | "assistant"; content: string };
export type AssistantRequest = { page: string; messages: ChatMessage[] };
export type AssistantResponse = { reply: string; actions: { label: string; href: string }[]; usage: { inputTokens: number; outputTokens: number } };

/** Every AI provider (mock, Anthropic) implements this interface. */
export interface AIProvider {
  name: string;
  assistant(req: AssistantRequest): Promise<AssistantResponse>;
}
