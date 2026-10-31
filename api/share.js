// GET /api/share?id=<room id>&k=<share key>: a room someone chose to share, read-only, for anyone with the link.
// The key is stored with the room when its owner makes a link; "Stop sharing" removes it, so old links stop working.
import { admin, sendError } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return sendError(res, 405, "method_not_allowed");
  const { id, k } = req.query || {};
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id) || typeof k !== "string" || !/^[A-Za-z0-9]{20,64}$/.test(k)) return sendError(res, 400, "bad_request");
  const { data, error } = await admin.from("rooms").select("name, data, updated_at, user_id").eq("id", id).maybeSingle();
  if (error) return sendError(res, 500, "share_failed");
  if (!data || !data.data || data.data.share !== k) return sendError(res, 404, "not_shared");
  const { data: owner } = await admin.from("profiles").select("display_name").eq("id", data.user_id).maybeSingle();
  const room = { ...data.data };
  delete room.share;
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ name: data.name, owner: (owner && owner.display_name) || null, room, updated_at: data.updated_at });
}
