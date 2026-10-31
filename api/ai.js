// POST /api/ai  { task: "design" | "translate", prompt: string }
// Checks who is asking and how many requests they have left, then streams Claude's reply back as plain text.
import Anthropic from "@anthropic-ai/sdk";
import { admin, userFrom, sendError } from "./_lib.js";

const anthropic = new Anthropic(); // reads ANTHROPIC_API_KEY
const MODEL = process.env.ROOMIZE_MODEL || "claude-opus-5-5";
// Server-side refusal fallback: if a request is declined, the API re-runs it on a suitable model in the same call.
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5"]);

// Daily limits for accounts; guests (anonymous sign-in) get a small lifetime allowance instead.
// "identify" names furniture in room-scan photos; it shares the translate counter in ai_usage.
const LIMITS = {
  design: { daily: 30, guestLifetime: 3, maxTokens: 16000, effort: "medium" },
  translate: { daily: 60, guestLifetime: 30, maxTokens: 2000, effort: "low" },
  identify: { daily: 60, guestLifetime: 30, maxTokens: 300, counter: "translate", model: process.env.ROOMIZE_VISION_MODEL || "claude-sonnet-5-5" },
};
// what each furniture type looks like, so a photo can be matched to the right one
const FURNITURE = {
  bed_double: "double or queen bed, about 140 to 160 cm wide",
  bed_single: "single bed, about 90 to 110 cm wide",
  nightstand: "small bedside table, often with a drawer, about 50 to 60 cm high",
  desk: "desk or work table for a computer or studying",
  office_chair: "desk chair, usually on wheels, often with arms",
  sofa: "sofa or couch for two or more people",
  armchair: "armchair or lounge chair for one person",
  coffee_table: "low table that stands in front of a sofa",
  tv_stand: "low media cabinet, often with a TV on it",
  wardrobe: "tall closet with doors for hanging clothes",
  bookshelf: "open cube shelf with square compartments",
  bookcase: "tall bookcase with shelves of books",
  dresser: "waist-high chest of drawers",
  dining_table: "dining or kitchen table",
  dining_chair: "chair with a back, made for a dining table",
  rug: "rug or carpet on the floor",
  plant: "potted plant",
  floor_lamp: "standing floor lamp",
  beanbag: "beanbag chair",
  wall_tv: "TV mounted on a wall",
  kitchen_counter: "kitchen base cabinets with a worktop",
  sink_counter: "kitchen counter with a sink",
  cooktop_counter: "kitchen counter with a hob or cooktop, or a freestanding stove",
  fridge: "fridge or refrigerator",
  microwave_cart: "microwave oven, or a small kitchen cart or trolley",
  kitchen_island: "freestanding kitchen island or counter you can walk around",
  bar_stool: "tall stool (seat about 65 to 80 cm high) for a kitchen counter or bar, with or without a low back",
  steel_shelf: "open shelf with a metal frame",
  drawer_shelf: "open shelf unit with drawers in the lower part",
  toilet: "toilet",
  vanity: "bathroom washbasin, with or without a cabinet under it",
  shower: "shower booth or glass shower enclosure",
  bathtub: "bathtub",
  washer: "washing machine",
  towel_rack: "towel rack or towel rail",
  mirror_cabinet: "bathroom mirror or mirror cabinet"
};
const IDENTIFY_PROMPT = `This photo comes from someone scanning their room with a phone. Name the one piece of furniture in the middle of the photo.
Choose the type whose description fits best:
${Object.entries(FURNITURE).map(([k, v]) => `- ${k}: ${v}`).join("\n")}
Look at its height and shape before you choose: a tall stool is a bar_stool, not a nightstand or a dining_chair.
Reply with JSON only, no other text: {"type": "<one of the types above, or none>", "color": "#rrggbb", "confidence": <0 to 1>}
"color" is the main colour of that piece. Use "none" if the middle of the photo isn't one of these.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return sendError(res, 405, "method_not_allowed");
  const { task, prompt, image } = req.body || {};
  const limit = LIMITS[task];
  if (!limit) return sendError(res, 400, "bad_request");
  if (task === "identify") {
    // a small JPEG from the scan camera, base64 without the data: prefix
    if (typeof image !== "string" || image.length > 400000 || !/^[A-Za-z0-9+/=]+$/.test(image)) return sendError(res, 400, "bad_request");
  } else if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 30000) return sendError(res, 400, "bad_request");

  const user = await userFrom(req);
  if (!user) return sendError(res, 401, "not_signed_in");
  const guest = !!user.is_anonymous;

  const { data: allowed, error } = await admin.rpc("use_ai", {
    p_user: user.id, p_kind: limit.counter || task, p_daily: guest ? limit.guestLifetime : limit.daily, p_lifetime: guest ? limit.guestLifetime : null,
  });
  if (error) return sendError(res, 500, "usage_check_failed");
  if (!allowed) return sendError(res, 429, "limit_reached", { guest });

  const model = limit.model || MODEL;
  const content = task === "identify"
    ? [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } }, { type: "text", text: IDENTIFY_PROMPT }]
    : prompt;
  const params = { model, max_tokens: limit.maxTokens, messages: [{ role: "user", content }] };
  if (limit.effort) params.output_config = { effort: limit.effort };
  if (FALLBACK_MODELS.has(model)) Object.assign(params, { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });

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
    console.error("ai request failed", { task, model, status: err?.status, type: err?.error?.error?.type || err?.name, message: err?.error?.error?.message || err?.message });
    if (err instanceof Anthropic.RateLimitError) res.write("\n[[ROOMIZE_ERROR:rate_limited]]");
    else if (!(err instanceof Anthropic.APIUserAbortError)) res.write("\n[[ROOMIZE_ERROR:server_error]]");
  }
  res.end();
}
