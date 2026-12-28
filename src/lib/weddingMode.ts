import { supabase } from "@/lib/supabase";
export type WeddingMode = "pre" | "grande-dia";
export type WeddingSearchParams = Promise<{ modo?: string | string[] }>;
export async function readWeddingMode(): Promise<WeddingMode | null> {
  try {
    const { data, error } = await supabase.rpc("get_wedding_app_mode");
    if (error) return null;
    return data === "grande-dia" ? "grande-dia" : "pre";
  } catch { return null; }
}
