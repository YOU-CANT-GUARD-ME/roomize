// Public settings the web page needs to talk to Supabase. The anon key is meant to be public;
// row-level security in supabase/setup.sql decides what it can read and write.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "public, max-age=300");
  res.status(200).json({ supabaseUrl: process.env.SUPABASE_URL, supabaseAnonKey: process.env.SUPABASE_ANON_KEY });
}
