// Shared helpers for the serverless functions: Supabase (service role) and sign-in checks.
import { createClient } from "@supabase/supabase-js";

export const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// Returns the signed-in Supabase user for this request, or null.
export async function userFrom(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;
  const { data, error } = await admin.auth.getUser(token);
  return error ? null : data.user;
}

export function sendError(res, status, code, extra = {}) {
  res.status(status).json({ error: code, ...extra });
}
