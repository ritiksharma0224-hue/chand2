"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { config } from "@/config";
import confetti from "canvas-confetti";

interface FinalSceneProps {
  onTriggerEasterEgg: () => void;
}

interface Lantern {
  id: number;
  left: number; // percentage
  delay: number;
  duration: number;
  size: number;
}

export default function FinalScene({ onTriggerEasterEgg }: FinalSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lanterns, setLanterns] = useState<Lantern[]>([]);
  const [loveClicks, setLoveClicks] = useState(0);

  // Generate lanterns
  useEffect(() => {
    const items = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 90 + 5,
      delay: Math.random() * 10,
      duration: Math.random() * 12 + 15, // Slow drift
      size: Math.random() * 15 + 15, // 15px to 30px
    }));
    setLanterns(items);
  }, []);

  // Fireworks Canvas particles system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;
      size: number;
      gravity: number;
    }> = [];

    const colors = ["#ec4899", "#8b5cf6", "#fbbf24", "#38bdf8", "#f43f5e", "#10b981"];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const createExplosion = (x: number, y: number) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = Math.random() * 40 + 60;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          alpha: 1,
          size: Math.random() * 2 + 1,
          gravity: 0.05,
        });
      }
    };

    // Auto trigger fireworks
    let timer = 0;
    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Randomly launch fireworks
      timer++;
      if (timer % 80 === 0) {
        createExplosion(
          Math.random() * canvas.width * 0.6 + canvas.width * 0.2,
          Math.random() * canvas.height * 0.4 + canvas.height * 0.1
        );
      }

      // Draw & update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= 0.012;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(update);
    };
    update();

    // Launch initial firework
    createExplosion(window.innerWidth / 2, window.innerHeight / 3);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleLoveClick = () => {
    const nextClicks = loveClicks + 1;
    setLoveClicks(nextClicks);

    // Heart shapes confetti burst
    const defaults = { spread: 360, ticks: 100, gravity: 0.8, decay: 0.94, startVelocity: 15, colors: ["#ec4899", "#f43f5e", "#ff85a2"] };
    confetti({
      ...defaults,
      particleCount: 40,
      scalar: 1.2,
      shapes: ["heart"] as any
    });

    if (nextClicks >= 5) {
      onTriggerEasterEgg();
      setLoveClicks(0);
    }
  };

  return (
    <section className="relative min-h-screen bg-[#07020d] py-24 px-6 overflow-hidden flex flex-col items-center justify-center select-none">
      {/* Fireworks canvas in background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Sky Lanterns Container */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {lanterns.map((lantern) => (
          <motion.div
            key={lantern.id}
            initial={{ y: "105vh", x: `${lantern.left}vw`, opacity: 0 }}
            animate={{
              y: "-10vh",
              x: [
                `${lantern.left}vw`,
                `${lantern.left + (lantern.id % 2 === 0 ? 4 : -4)}vw`,
                `${lantern.left}vw`
              ],
              opacity: [0, 0.7, 0.7, 0]
            }}
            transition={{
              duration: lantern.duration,
              delay: lantern.delay,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute flex items-center justify-center"
          >
            {/* Sky Lantern SVG shape with fire glow */}
            <svg 
              viewBox="0 0 40 60" 
              className="fill-amber-500/80 filter drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]"
              style={{ width: lantern.size, height: lantern.size * 1.5 }}
            >
              {/* Lantern envelope */}
              <path d="M 5,5 Q 20,0 35,5 L 30,50 Q 20,53 10,50 Z" />
              {/* Bottom opening */}
              <ellipse cx="20" cy="50" rx="10" ry="3" fill="#78350f" />
              {/* Internal flame glow */}
              <circle cx="20" cy="48" r="4" fill="#fffbeb" className="animate-pulse" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Heartfelt card */}
      <div className="z-10 text-center max-w-2xl px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="p-8 md:p-12 rounded-3xl glassmorphism relative overflow-hidden"
        >
          {/* Subtle gold double borders */}
          <div className="absolute inset-3 border border-romantic-gold/15 rounded-2xl pointer-events-none" />

          <motion.div
            initial={{ rotate: -10, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="flex justify-center mb-6 text-rose-500"
          >
            <Heart className="w-16 h-16 fill-rose-500 animate-heartbeat filter drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]" />
          </motion.div>

          <h1 className="text-3xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-6 drop-shadow-md leading-tight">
            Happy Birthday, My Love ❤️
          </h1>

          <p className="text-base md:text-lg text-pink-100 font-sans leading-relaxed mb-10 max-w-lg mx-auto">
            You are my yesterday, my today, and my forever. Thank you for filling my life with endless happiness, magic, and warmth. May all your dreams come true today, my princess.
          </p>

          {/* I Love You Forever Pulsing Button */}
          <div className="flex flex-col items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLoveClick}
              className="relative group px-10 py-4 rounded-full text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-[0_0_35px_rgba(236,72,153,0.6)] cursor-pointer bg-gradient-to-r from-pink-600 via-rose-500 to-romantic-purple"
            >
              {/* Inner gold flashing glow border */}
              <div className="absolute inset-0 bg-gradient-to-r from-romantic-gold to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center justify-center gap-3 tracking-widest text-sm uppercase">
                I Love You Forever ♾️
              </span>
            </motion.button>
            <span className="text-[10px] uppercase tracking-widest text-pink-300/30 font-sans mt-1">
              Tap 5 times for a secret {loveClicks > 0 && `(${loveClicks}/5)`}
            </span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 text-[10px] uppercase tracking-widest text-pink-300/10 font-sans">
        Infinite Love ♾️
      </div>
    </section>
  );
}
