import type { AIProvider } from "./types";
import { mockProvider } from "./mock";

/** Returns the configured provider. Phase 3 adds the Anthropic provider when AI_MODE=anthropic. */
export function getAIProvider(): AIProvider {
  return mockProvider;
}
export * from "./types";
