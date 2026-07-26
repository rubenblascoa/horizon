# AI Integration

## Architecture

Horizon integrates Artificial Intelligence to enhance user capabilities and automate workflows. We primarily use the **Vercel AI SDK** to abstract away provider-specific implementations and enable seamless streaming.

## Providers

- **OpenAI**: Primary provider for complex reasoning and natural language tasks (GPT-4o).
- **Anthropic**: Used for specific long-context tasks (Claude 3.5 Sonnet).

## Implementation Details

### Edge vs Serverless

AI route handlers are typically deployed as Edge Functions to minimize cold start times and improve time-to-first-byte (TTFB) when streaming responses.

### Streaming Responses

We utilize `StreamingTextResponse` from the Vercel AI SDK to stream AI-generated text directly to the UI, providing a highly responsive user experience.

### Context Management

To maintain context in conversations, we store conversation history in our database and retrieve relevant messages before sending prompts to the AI provider. Retrieval-Augmented Generation (RAG) is implemented using vector embeddings for document queries.
