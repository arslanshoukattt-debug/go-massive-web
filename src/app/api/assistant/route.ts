import Anthropic from "@anthropic-ai/sdk";
import { ASSISTANT_SYSTEM } from "../../../lib/assistant-knowledge";

/* The website assistant. Answers from the site's own content (see
 * assistant-knowledge.ts) using Claude. Needs ANTHROPIC_API_KEY set in the
 * Vercel project; without it the chat falls back to its contact options. */

const MODEL = "claude-opus-5-5";
const MAX_TURNS = 20; // messages kept from one conversation
const MAX_CHARS = 1200; // per visitor message

// Best-effort limit per visitor, per server instance: 30 messages an hour.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 30;
}

type Turn = { role: "user" | "assistant"; text: string };

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let turns: Turn[];
  try {
    const body = await req.json();
    turns = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: Turn) => (m?.role === "user" || m?.role === "assistant") && typeof m.text === "string" && m.text.trim())
      .slice(-MAX_TURNS)
      .map((m: Turn) => ({ role: m.role, text: m.text.slice(0, MAX_CHARS) }));
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const messages: Anthropic.MessageParam[] = turns.map((t) => ({ role: t.role, content: t.text }));
  const client = new Anthropic();
  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "low" }, // short website answers
      system: [{ type: "text", text: ASSISTANT_SYSTEM, cache_control: { type: "ephemeral" } }],
      messages,
    });
    if (response.stop_reason === "refusal") {
      return Response.json({ reply: "I can't help with that one, but the team can. You can book a call or message us on WhatsApp." });
    }
    const reply = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
    return Response.json({ reply: reply || "Sorry, I didn't catch that. Could you rephrase?" });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "busy" }, { status: 503 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error("assistant: API error", error.status, error.message);
    } else {
      console.error("assistant: unexpected error", error);
    }
    return Response.json({ error: "failed" }, { status: 502 });
  }
}
