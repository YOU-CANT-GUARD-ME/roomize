// DELETE /api/account: permanently deletes the signed-in user. Their profile, rooms and usage go with them (on delete cascade).
import { admin, userFrom, sendError } from "./_lib.js";

export default async function handler(req, res) {
  if (req.method !== "DELETE") return sendError(res, 405, "method_not_allowed");
  const user = await userFrom(req);
  if (!user) return sendError(res, 401, "not_signed_in");
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) return sendError(res, 500, "delete_failed");
  res.status(204).end();
}
