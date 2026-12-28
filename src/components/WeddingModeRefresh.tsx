"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { readWeddingMode, type WeddingMode } from "@/lib/weddingMode";
export default function WeddingModeRefresh({ mode }: { mode: WeddingMode }) {
  const router = useRouter();
  useEffect(() => {
    let active = true, busy = false;
    const check = async () => {
      if (busy || document.visibilityState === "hidden") return;
      busy = true;
      const current = await readWeddingMode();
      busy = false;
      if (active && current !== null && current !== mode) router.refresh();
    };
    const timer = window.setInterval(check, 60000);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("pageshow", check);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("pageshow", check);
    };
  }, [mode, router]);
  return null;
}
