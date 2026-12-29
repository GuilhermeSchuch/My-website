import { useEffect, useRef } from "react";
import { drawNight } from "./night";

export default function Artwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      // Keep the pixel art crisp at a maximum of 420 rows.
      const scale = Math.min(1, 420 / height);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      drawNight(ctx);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} className="hero-art" aria-hidden="true" />;
}
