"use client";

import { useEffect, useRef } from "react";

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
  type: "heart" | "sparkle";
}

export default function HeartCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, active: false });
  const sparklesRef = useRef<Sparkle[]>([]);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches || "ontouchstart" in window;
    if (isMobile) return;

    // Add cursor hiding class to document body
    document.body.classList.add("custom-cursor-active");

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;

      // Add a particle on mouse move
      if (Math.random() < 0.4) {
        addSparkle(e.clientX, e.clientY);
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    const handleMouseClick = (e: MouseEvent) => {
      // Spawn burst of particles on click
      for (let i = 0; i < 12; i++) {
        addSparkle(e.clientX, e.clientY, true);
      }
    };

    const colors = ["#ec4899", "#f472b6", "#c084fc", "#a855f7", "#fbbf24"];

    const addSparkle = (x: number, y: number, isBurst = false) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = isBurst ? Math.random() * 3 + 1 : Math.random() * 1 + 0.2;
      const type = Math.random() < 0.3 ? "heart" : "sparkle";
      
      sparklesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBurst ? 0.5 : 1), // Drift upwards
        alpha: 1,
        size: isBurst ? Math.random() * 8 + 6 : Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleMouseClick);

    // Draw helper functions
    const drawHeartShape = (context: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      context.beginPath();
      context.moveTo(x, y + size / 4);
      context.quadraticCurveTo(x, y - size / 2, x - size / 2, y - size / 2);
      context.quadraticCurveTo(x - size, y - size / 2, x - size, y + size / 4);
      context.quadraticCurveTo(x - size, y + size * 0.7, x, y + size * 1.1);
      context.quadraticCurveTo(x + size, y + size * 0.7, x + size, y + size / 4);
      context.quadraticCurveTo(x + size, y - size / 2, x + size / 2, y - size / 2);
      context.quadraticCurveTo(x, y - size / 2, x, y + size / 4);
      context.closePath();
    };

    const drawSparkleShape = (context: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      context.beginPath();
      context.moveTo(x, y - size);
      context.quadraticCurveTo(x, y, x + size, y);
      context.quadraticCurveTo(x, y, x, y + size);
      context.quadraticCurveTo(x, y, x - size, y);
      context.quadraticCurveTo(x, y, x, y - size);
      context.closePath();
    };

    // Animation loop
    let animationFrameId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lerp custom cursor position
      const mouse = mouseRef.current;
      const dx = mouse.targetX - mouse.x;
      const dy = mouse.targetY - mouse.y;
      mouse.x += dx * 0.15;
      mouse.y += dy * 0.15;

      // Update & Draw particles
      const sparkles = sparklesRef.current;
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.015;
        s.size *= 0.98;

        if (s.alpha <= 0 || s.size < 1) {
          sparkles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;

        if (s.type === "heart") {
          drawHeartShape(ctx, s.x, s.y, s.size);
          ctx.fill();
        } else {
          drawSparkleShape(ctx, s.x, s.y, s.size);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw custom cursor heart
      if (mouse.active) {
        ctx.save();
        ctx.fillStyle = "#ec4899";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "rgba(236, 72, 153, 0.8)";
        
        // Glow effect
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
        ctx.fill();

        // Main heart cursor
        drawHeartShape(ctx, mouse.x, mouse.y - 2, 12);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleMouseClick);
      cancelAnimationFrame(animationFrameId);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[10000]"
    />
  );
}
