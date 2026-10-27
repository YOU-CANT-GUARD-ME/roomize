// POST /api/handoff: a one-time login code for the signed-in user, so their phone can open the room scan without logging in.
// The code works once and expires on its own; no email is sent.
import { admin, userFrom, sendError } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return sendError(res, 405, "method_not_allowed");
  const user = await userFrom(req);
  if (!user) return sendError(res, 401, "not_signed_in");
  // guests have no email to make a code for
  if (user.is_anonymous || !user.email) return sendError(res, 400, "guest");
  const { data, error } = await admin.auth.admin.generateLink({ type: "magiclink", email: user.email });
  const code = data && data.properties && data.properties.hashed_token;
  if (error || !code) return sendError(res, 500, "handoff_failed");
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ code });
}
