"use client";

import { useEffect, useRef } from "react";

export default function LiquidCanvasBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const dpr = window.devicePixelRatio || 1;

      // Use clientWidth and clientHeight to get layout size, ignoring scale transforms (like scale: 0)
      width = parent.clientWidth || 480;
      height = parent.clientHeight || 480;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Solid background fill on resize to prevent initial black/transparent flicker
      ctx.fillStyle = "#ffa46b";
      ctx.fillRect(0, 0, width, height);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let time = 0;

    const drawBlob = (
      cx: number,
      cy: number,
      baseRadius: number,
      t: number,
      numPoints: number,
      amplitude: number
    ) => {
      ctx.beginPath();
      for (let i = 0; i <= numPoints; i++) {
        const angle = (i * Math.PI * 2) / numPoints;
        const offset =
          Math.sin(angle * 3 + t * 1.5) *
          Math.cos(angle * 2 - t * 0.8) *
          amplitude;
        const r = Math.max(10, baseRadius + offset);
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
    };

    const render = () => {
      time += 0.015; // Increased speed for visible, smooth flow

      const size = Math.min(width, height);

      // Solid Peach background fill to eliminate any color banding/posterization
      ctx.fillStyle = "#ffa46b";
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      // Use standard blending for a smooth mesh gradient effect
      ctx.globalCompositeOperation = "source-over";

      // Blob 1: Pink blob (#FF4C7B -> rgb(255, 76, 123)) on the left-top side (smaller size)
      const cx1 = width * 0.35 + Math.sin(time * 0.6) * width * 0.15;
      const cy1 = height * 0.4 + Math.cos(time * 0.4) * height * 0.15;
      const r1 = size * (0.58 + Math.sin(time * 0.3) * 0.04);

      const grad1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, r1);
      grad1.addColorStop(0, "rgba(255, 76, 123, 0.95)");
      grad1.addColorStop(0.5, "rgba(255, 76, 123, 0.5)");
      grad1.addColorStop(1, "rgba(255, 76, 123, 0)");

      ctx.fillStyle = grad1;
      drawBlob(cx1, cy1, r1, time, 12, size * 0.05);
      ctx.fill();

      // Blob 2: Pink blob on the right-bottom side (smaller size)
      const cx2 = width * 0.65 + Math.cos(time * 0.5) * width * 0.15;
      const cy2 = height * 0.6 + Math.sin(time * 0.7) * height * 0.15;
      const r2 = size * (0.48 + Math.cos(time * 0.3) * 0.04);

      const grad2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, r2);
      grad2.addColorStop(0, "rgba(255, 76, 123, 0.9)");
      grad2.addColorStop(0.5, "rgba(255, 76, 123, 0.4)");
      grad2.addColorStop(1, "rgba(255, 76, 123, 0)");

      ctx.fillStyle = grad2;
      drawBlob(cx2, cy2, r2, time + 2.0, 10, size * 0.04);
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
