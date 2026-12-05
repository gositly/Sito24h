import { createClient } from "npm:@supabase/supabase-js@2";
Deno.serve(async () => {
  const s = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const e = await s.storage.emptyBucket("assistance-files");
  const d = await s.storage.deleteBucket("assistance-files");
  return new Response(JSON.stringify({ empty: e.error?.message ?? "ok", del: d.error?.message ?? "ok" }));
});
