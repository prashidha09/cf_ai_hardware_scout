# cf_ai_hardware_scout 🎮⚙️

An AI-powered hardware recommendation agent built on Cloudflare. Ask it anything about building a gaming PC for Dota 2 and it gives you technical, budget-aware recommendations in real time.

## Features
- 🤖 LLM powered by Llama 3.1 via Cloudflare Workers AI
- 🧠 Stateful memory using Durable Objects (remembers your budget + game)
- 💬 Real-time streaming chat via WebSockets
- ⚡ Built on Cloudflare Agents SDK + @cloudflare/ai-chat

## Tech Stack
- Cloudflare Workers + Durable Objects
- Workers AI (Llama 3.1 8B Instruct)
- @cloudflare/ai-chat + Agents SDK
- React + Vite frontend

## Running Locally

**Prerequisites:** Node.js 18+, Cloudflare account, Wrangler CLI

**Terminal 1 (backend):**
```bash
npm install
npx wrangler dev
```

**Terminal 2 (frontend):**
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Example Questions
- "What GPU should I get for Dota 2 with a $2500 budget?"
- "Build me a full PC for high FPS Dota 2"
- "What CPU pairs best with an RTX 4080?"
- "How much RAM do I need for gaming and streaming?"
