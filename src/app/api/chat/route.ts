import { handleChatRequest } from "@/lib/chat/handler";
import { siteInstructions } from "@/lib/chat/site-knowledge";

/** Longest a single chat request may run on Vercel, in seconds. */
export const maxDuration = 30;

/**
 * POST /api/chat - the browser sends the conversation, the reply streams back.
 * The model ID comes from the CHAT_MODEL environment variable, never from code.
 */
export async function POST(request: Request): Promise<Response> {
  return handleChatRequest(request, {
    model: process.env.CHAT_MODEL || undefined,
    instructions: siteInstructions,
  });
}
