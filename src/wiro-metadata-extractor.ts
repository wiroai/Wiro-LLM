import type { MetadataExtractor } from '@ai-sdk/openai-compatible';
import type { JSONObject, JSONValue, SharedV4ProviderMetadata } from '@ai-sdk/provider';

/**
 * The PII Protection result the gateway adds to an answer, by Wiro's names:
 * the level applied, how many different placeholders the run's text holds, a
 * warning, the final name of each placeholder the caller listed in `piinew`,
 * and the values Wiro masked in transit (given once; Wiro keeps none).
 */
const PII_FIELDS = ['piiprotection', 'piimasked', 'piiwarning', 'piinames', 'piiadded'] as const;

/**
 * Reads `usage.cost`, the amount Wiro billed for the call in USD, from a
 * response body or a stream chunk.
 */
function readCost(value: unknown): number | undefined {
  if (value == null || typeof value !== 'object') return undefined;
  const usage = (value as { usage?: unknown }).usage;
  if (usage == null || typeof usage !== 'object') return undefined;
  const cost = (usage as { cost?: unknown }).cost;
  return typeof cost === 'number' && Number.isFinite(cost) ? cost : undefined;
}

/**
 * Reads the PII Protection result from a response body or a stream chunk. An
 * answer without one (a call at the `off` level) has none of the fields.
 */
function readPii(value: unknown): JSONObject | undefined {
  if (value == null || typeof value !== 'object') return undefined;
  const fields: Record<string, JSONValue> = {};
  for (const key of PII_FIELDS) {
    const field = (value as Record<string, unknown>)[key];
    if (field !== undefined && field !== null) fields[key] = field as JSONValue;
  }
  return Object.keys(fields).length > 0 ? fields : undefined;
}

function toProviderMetadata(
  cost: number | undefined,
  pii: JSONObject | undefined,
): SharedV4ProviderMetadata | undefined {
  if (cost === undefined && pii === undefined) return undefined;
  return { wiro: { ...pii, ...(cost === undefined ? {} : { cost }) } };
}

/**
 * Puts the billed amount of each call in `providerMetadata.wiro.cost`, and the
 * call's PII Protection result beside it. A streamed call reports the cost in
 * the last chunk, together with the token usage, and the PII result in the
 * first.
 */
export const wiroMetadataExtractor: MetadataExtractor = {
  extractMetadata: async ({ parsedBody }) =>
    toProviderMetadata(readCost(parsedBody), readPii(parsedBody)),

  createStreamExtractor: () => {
    let cost: number | undefined;
    let pii: JSONObject | undefined;

    return {
      processChunk(parsedChunk) {
        const chunkCost = readCost(parsedChunk);
        if (chunkCost !== undefined) cost = chunkCost;
        pii ??= readPii(parsedChunk);
      },
      buildMetadata: () => toProviderMetadata(cost, pii),
    };
  },
};
