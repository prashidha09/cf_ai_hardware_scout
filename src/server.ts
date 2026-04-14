import { AIChatAgent } from "@cloudflare/ai-chat";
import { createWorkersAI } from "workers-ai-provider";
import { streamText, convertToModelMessages } from "ai";
import { routeAgentRequest } from "agents";

export class ChatAgent extends AIChatAgent {
  initialState = {
    userName: "Prashidha",
    targetGame: "Dota 2",
    budget: 2500
  };

  async onChatMessage(onFinish: Parameters<AIChatAgent["onChatMessage"]>[0]) {
    const ai = createWorkersAI({ binding: (this.env as any).AI });
    const messages = await convertToModelMessages(this.messages);
    const result = streamText({
      model: ai("@cf/meta/llama-3.1-8b-instruct"),
      system: `You are a Hardware Scout for ${this.state.userName}. They want to build a high-end gaming PC for ${this.state.targetGame}. Budget is $${this.state.budget}. Be technical, specific, and helpful.`,
      messages,
      onFinish,
    });
    return result.toUIMessageStreamResponse();
  }
}

export default {
  async fetch(request: Request, env: any, ctx: any) {
    return (
      await routeAgentRequest(request, env, ctx) ||
      new Response("Hardware Scout is running!", { status: 200 })
    );
  },
};
