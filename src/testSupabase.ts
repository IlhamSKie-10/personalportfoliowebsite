// src/testSupabase.ts
import { supabase } from "./lib/supabase";

export async function testConnection() {
  const { data, error } = await supabase.from("nama_tabel").select("*").limit(1);

  if (error) {
    console.error("❌ Gagal konek ke Supabase:", error);
  } else {
    console.log("✅ Koneksi berhasil, data:", data);
  }
}
