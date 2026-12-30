"use client";

import { useEffect } from "react";

const LIGHT = "#fbfaf7";
const GREEN = "#3f4635";
const STORAGE_KEY = "wedding:dynamic-theme-test";

export default function DynamicThemeTest() {
  useEffect(() => {
    const option = new URLSearchParams(window.location.search).get("barras");
    let mode = option === "edge" ? "edge" : option === "teste" ? "1" : "";

    try {
      if (option === "edge" || option === "teste") localStorage.setItem(STORAGE_KEY, mode);
      else if (option === "padrao") localStorage.removeItem(STORAGE_KEY);
      else mode = localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      // The explicit URL still works when storage is unavailable.
    }

    if (mode !== "1" && mode !== "edge") return;

    // Opt into the browser's native edge-to-edge support only for this test.
    // Keep theme-color opaque: transparent theme-color is not reliable.
    const edge = mode === "edge";
    const viewportMeta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    const originalViewport = viewportMeta?.content;
    const root = document.documentElement;

    if (edge && viewportMeta) {
      const values = viewportMeta.content.split(",").map(value => value.trim())
        .filter(value => !/^viewport-fit\s*=/.test(value));
      viewportMeta.content = [...values, "viewport-fit=cover"].join(", ");
      root.dataset.edgeTest = "true";
    }

    const surfaces = Array.from(
      document.querySelectorAll<HTMLElement>("main [data-theme-surface]")
    );
    let frame = 0;
    let applied = "";

    const update = () => {
      frame = 0;
      const viewport = window.visualViewport;
      const y = (viewport?.offsetTop ?? 0) + 12;
      const x = (viewport?.offsetLeft ?? 0) + (viewport?.width ?? window.innerWidth) / 2;

      // Sample the upper edge of the visible page, including transformed
      // panels which deliberately do not receive pointer events.
      let color = LIGHT;
      for (const surface of surfaces) {
        const rect = surface.getBoundingClientRect();
        if (rect.top <= y && rect.bottom > y && rect.left <= x && rect.right > x) {
          color = surface.dataset.themeSurface === "green" ? GREEN : LIGHT;
        }
      }

      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (!meta) return;
      if (color !== applied || meta.content !== color) {
        meta.content = color;
        applied = color;
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    document.addEventListener("visibilitychange", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    surfaces.forEach(surface => observer.observe(surface));

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      document.removeEventListener("visibilitychange", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (meta) meta.content = GREEN;
      if (edge) {
        if (viewportMeta && originalViewport !== undefined) viewportMeta.content = originalViewport;
        delete root.dataset.edgeTest;
      }
    };
  }, []);

  return null;
}
