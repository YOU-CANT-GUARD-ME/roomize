// POST /api/ai  { task: "design" | "translate", prompt: string }
// Checks who is asking and how many requests they have left, then streams Claude's reply back as plain text.
import Anthropic from "@anthropic-ai/sdk";
import { admin, userFrom, sendError } from "./_lib.js";

const anthropic = new Anthropic(); // reads ANTHROPIC_API_KEY
const MODEL = process.env.ROOMIZE_MODEL || "claude-opus-5-5";
// Server-side refusal fallback: if a request is declined, the API re-runs it on a suitable model in the same call.
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5"]);

// Daily limits for accounts; guests (anonymous sign-in) get a small lifetime allowance instead.
const LIMITS = {
  design: { daily: 30, guestLifetime: 3, maxTokens: 16000, effort: "medium" },
  translate: { daily: 60, guestLifetime: 10, maxTokens: 2000, effort: "low" },
};

export default async function handler(req, res) {
  if (req.method !== "POST") return sendError(res, 405, "method_not_allowed");
  const { task, prompt } = req.body || {};
  const limit = LIMITS[task];
  if (!limit || typeof prompt !== "string" || !prompt.trim() || prompt.length > 30000) return sendError(res, 400, "bad_request");

  const user = await userFrom(req);
  if (!user) return sendError(res, 401, "not_signed_in");
  const guest = !!user.is_anonymous;

  const { data: allowed, error } = await admin.rpc("use_ai", {
    p_user: user.id, p_kind: task, p_daily: guest ? limit.guestLifetime : limit.daily, p_lifetime: guest ? limit.guestLifetime : null,
  });
  if (error) return sendError(res, 500, "usage_check_failed");
  if (!allowed) return sendError(res, 429, "limit_reached", { guest });

  const params = {
    model: MODEL,
    max_tokens: limit.maxTokens,
    output_config: { effort: limit.effort },
    messages: [{ role: "user", content: prompt }],
  };
  if (FALLBACK_MODELS.has(MODEL)) Object.assign(params, { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  const stream = anthropic.beta.messages.stream(params);
  req.on("close", () => { if (!res.writableEnded) stream.abort(); });
  try {
    for await (const event of stream) {
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") res.write(event.delta.text);
    }
    const final = await stream.finalMessage();
    // The page looks for this marker to tell a declined or cut-off reply from a finished one.
    if (final.stop_reason === "refusal") res.write("\n[[ROOMIZE_ERROR:refused]]");
    else if (final.stop_reason === "max_tokens") res.write("\n[[ROOMIZE_ERROR:invalid_json]]");
  } catch (err) {
    // Record why Claude failed (shows in Vercel → Logs). Never logs the API key or the user's prompt.
    console.error("ai request failed", { task, model: MODEL, status: err?.status, type: err?.error?.error?.type || err?.name, message: err?.error?.error?.message || err?.message });
    if (err instanceof Anthropic.RateLimitError) res.write("\n[[ROOMIZE_ERROR:rate_limited]]");
    else if (!(err instanceof Anthropic.APIUserAbortError)) res.write("\n[[ROOMIZE_ERROR:server_error]]");
  }
  res.end();
}
