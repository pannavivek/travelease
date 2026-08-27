"use client";

import { createClient } from "@/lib/supabase/client";

export default function TestPage() {
  const supabase = createClient();

  console.log("Supabase:", supabase);

  return (
    <div className="p-10">
      <h1>Supabase Connected ✅</h1>
    </div>
  );
}