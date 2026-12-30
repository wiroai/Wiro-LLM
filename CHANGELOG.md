# Changelog

## 0.2.10

The model ID types for autocomplete list today's catalog. The provider is the same as in 0.2.9.

- `WiroChatModelId` lists `wiro/qwen-4-35b-a3b` instead of `alibaba/qwen-4-35b-a3b`, which Wiro retires on January 5, 2027. Code that uses the old ID has to switch before then.
- The media lists have 28 new models, among them `bytedance/seedance-2-6`, `ideogram/v4-6`, `meta/muse-video-2`, `heygen/avatar-6` and `topaz/image-upscale`.
- Any model ID still works as a string.

## 0.2.9

The cost of an image, speech, transcription or video call is what your wallet paid. Chat calls are the same as in 0.2.8.

- `providerMetadata.wiro.cost` often showed the list price, because Wiro records the charge a moment after a task ends and the provider did not look again. An image on `pruna/p-image-2`, which has a 50% discount, showed `0.003` while the wallet paid $0.0015.
- On a model with a discount for your account, the provider now checks for the charge again when it is not there yet, up to five times, a second apart, so a call can take a second or two longer. If the charge is still not there, `cost` is the list price, and a check that fails never loses the result. `abortSignal` ends this wait too.
- The status of a video task that failed or was cancelled shows a cost of `0`, not the list price.

## 0.2.8

`WiroChatModelId` lists the models the gateway serves today. The provider is the same as in 0.2.7.

- New in the list: `claude/opus-5-6`, `claude/sonnet-5-6`, `google/gemini-4-helium`, `openai/gpt-6-3-astra` and
  `meta/muse-glimmer-1-5-30b`.
- `google/gemini-4-argon`, which the gateway no longer serves, is gone. `google/gemini-4-carbon` is still there.
- Any model ID still works as a string.

## 0.2.7

The README describes PII Protection as Wiro runs it now. The provider is the same as in 0.2.6.

- At `ai`, a placeholder the model writes without its brackets, such as `PERSON_1`, now comes back with its value too, so the README no longer says it stays as the model wrote it.
- The text that follows a tool call now comes back with the values even without a `session_id`, so the README no longer asks for the same `session_id` on every step of a tool loop. It still suggests one `session_id` across the turns of a conversation, so a value keeps its placeholder from turn to turn.

## 0.2.6

Chat calls return the gateway's PII Protection result.

- `providerMetadata.wiro` carries `piiprotection`, `piimasked` and, when the gateway sends them, `piiwarning`, `piinames` and `piiadded`, beside `cost`, for `generateText` and `streamText` alike. At the `client` and `live` levels `piiadded` is the only copy of the values Wiro masked in transit.
- The README shows how to name a level, with the `x-wiro-pii-protection` header or `providerOptions.wiro.piiprotection`, and how to send your own placeholders in `providerOptions.wiro.piinew`.
- A call without a level is answered as before.

## 0.2.5

The media model ID types leave out five models that Wiro retires this week, so autocomplete offers their successors. The provider is the same as in 0.2.4.

- `WiroImageModelId` no longer lists `fireredteam/firered-image-edit`, `black-forest-labs/flux-1-fill-dev` and `wiroai/flux-upscaler`, which Wiro retires on December 14, 2026. Their successors are `fireredteam/firered-image-edit-1-1`, `yijunwang2/moss-anypaint` and `kandinskylab/kandinsky-imagesr-2-0`.
- `WiroSpeechModelId` no longer lists `google/gemini-3-1-tts` and `google/gemini-2-5-tts`, which Wiro retires on December 17, 2026. Their successor is `google/gemini-3-8-flash-tts`.
- `scripts/update-media-model-ids.mjs` leaves the five out with the other models that shut down soon.
- Any model ID still works as a string, so code that names one of these models compiles as before; Wiro answers with an error once the model is retired.

## 0.2.4

The examples and the model ID types move off OpenAI models that are shut down or shutting down. The provider is the same as in 0.2.3.

- Every example, the README, the agent skill and the live smoke script use `openai/gpt-6-luna` in place of `openai/gpt-5-4-nano`, which OpenAI shuts down on April 1, 2027. The image examples use `openai/gpt-image-2-6-sunburst` in place of `openai/gpt-image-2`, which OpenAI shuts down on February 10, 2027.
- `WiroChatModelId` lists the models the gateway serves today. `openai/gpt-5-nano` and `openai/gpt-5-mini`, which OpenAI shut down on December 11, 2026, are gone, and `openai/gpt-5-4-nano` is left out of autocomplete. New in the list are `openai/gpt-6-2-sol` and `openai/gpt-6-2-astra`, among others; `bytedance/seed-v2-lite`, `bytedance/seed-v2-mini` and `google/gemini-2-5-flash`, which the gateway no longer serves, are gone.
- `WiroImageModelId` lists today's catalog: `openai/gpt-image-1-5`, which left the catalog, is gone, and `openai/gpt-image-2` and `openai/gpt-image-2-custom` are left out of autocomplete. The other media ID types follow the catalog too.
- Any model ID still works as a string, so code that names one of these models compiles as before; Wiro answers with an error once the model is shut down.

## 0.2.3

The model ID types follow two catalog changes. MiniMax H3 Turbo moved from `lightx2v/minimax-h3-turbo` to `wiro/minimax-h3-turbo`, so `WiroVideoModelId` lists the new ID; the old one is no longer accepted by Wiro, so code that used it has to switch. `wiro/instructpix2pix`, which left the catalog, is no longer in `WiroImageModelId`. The provider is the same as in 0.2.2.

## 0.2.2

The model ID types for autocomplete (`WiroImageModelId`, `WiroSpeechModelId`, `WiroTranscriptionModelId` and `WiroVideoModelId`) list today's catalog: 12 models were added, among them `bytedance/seedream-5-5`, `klingai/kling-image-v4`, `bytedance/seedance-v2-5-flash` and `lightx2v/minimax-h3-turbo` (now `wiro/minimax-h3-turbo`, see 0.2.3), and `bytedance/seedance-pro-v1-5`, which left the catalog, was removed. Any other model ID still works as a string. `scripts/update-media-model-ids.mjs` leaves out live-session models by Wiro's renamed price method, `per-realtime-turn`. The provider is the same as in 0.2.1.

## 0.2.1

README only: the More from Wiro AI table lists the current Wiro AI repositories. The provider is the same as in 0.2.0.

## 0.2.0

The provider now covers Wiro's image, speech, transcription and video models as well as chat.

- `wiro.image(modelId)` for `generateImage`: text to image, and image editing from `prompt.images` and `prompt.mask`. `n`, `size`, `aspectRatio` and `seed` go to each model's own settings, whatever they are called, and a model with an image count setting makes several images in one task.
- `wiro.speech(modelId)` for `generateSpeech`, with `voice`, `language`, `outputFormat`, `instructions` and `speed` matched to the model's own options.
- `wiro.transcription(modelId)` for `transcribe`. A public audio URL goes straight to Wiro, and segment and word timings come back when the model writes them.
- `wiro.video(modelId)` for `experimental_generateVideo`, `experimental_startVideo` and `experimental_getVideoStatus`, with start and end frames, references, `resolution`, `duration`, `fps`, `generateAudio` and webhooks.
- Model settings in `providerOptions.wiro` go to the model as they are. Required settings left out get the model's catalog default.
- Every result names its Wiro task and cost in `providerMetadata.wiro`.
- `WiroTaskError` says why a task gave no result and which task it was.
- Signature projects keep using `API_KEY:API_SECRET`: Run API requests are signed with the secret, which is never sent.
- New settings: `runBaseURL` for the Run API and `poll` for how long image, speech and transcription calls wait.
- `WiroImageModelId`, `WiroSpeechModelId`, `WiroTranscriptionModelId` and `WiroVideoModelId` list the catalog's models for autocomplete.

## 0.1.3

- First release of `@wiro-ai/wiro-llm` from GitHub Actions through npm trusted publishing, with provenance. No code changes.

## 0.1.2

- The package is now published as `@wiro-ai/wiro-llm`, the same name as this repository. It replaces `@wiro-ai/ai-sdk-provider`: install the new name and update your imports. No code changes.

## 0.1.1

- Published from GitHub Actions through npm trusted publishing, with provenance. No code changes.

## 0.1.0

First release.

- `createWiro()` and the default `wiro` provider for AI SDK 7, built on `@ai-sdk/openai-compatible` and the Wiro LLM gateway at `https://llm.wiro.ai/v1`.
- Chat models through `wiro(modelId)`, `wiro.chatModel(modelId)` and `wiro.languageModel(modelId)`, with streaming, tool calls and structured output.
- Token usage on streamed calls, and JSON schema structured output for `Output.object`.
- `providerMetadata.wiro.cost`: the amount each call was billed, in USD, for both `generateText` and `streamText`.
- The key comes from the `apiKey` option or the `WIRO_API_KEY` environment variable, read when a request is made.
- `WiroChatModelId`, with the IDs of the 67 models the gateway serves today.
