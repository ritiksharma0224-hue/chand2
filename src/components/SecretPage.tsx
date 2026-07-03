"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowLeft } from "lucide-react";
import { config } from "@/config";

interface SecretPageProps {
  onClose: () => void;
}

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  rotate: number;
}

export default function SecretPage({ onClose }: SecretPageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [typedText, setTypedText] = useState("");
  const [typingComplete, setTypingComplete] = useState(false);
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  // Special Music for Easter Egg Page
  useEffect(() => {
    // Play separate special romantic music
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Mute any other background music by muting default global audio element or just playing this one
    // Since we created it, we can play it directly.
    audio.play().catch((err) => console.log("Special music play blocked", err));

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Typewriter effect
  useEffect(() => {
    const letter = config.easterEggLetter;
    let index = 0;
    const interval = setInterval(() => {
      if (index < letter.length) {
        setTypedText(letter.slice(0, index + 1));
        index++;
      } else {
        setTypingComplete(true);
        clearInterval(interval);
      }
    }, 40); // Type slightly slower for emotional readability

    return () => clearInterval(interval);
  }, []);

  // Falling hearts rain
  useEffect(() => {
    const items = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      y: Math.random() * -100, // start above screen
      size: Math.random() * 12 + 10,
      speed: Math.random() * 2 + 1.5,
      opacity: Math.random() * 0.4 + 0.3,
      rotate: Math.random() * 360,
    }));
    setHearts(items);

    const interval = setInterval(() => {
      setHearts((prev) =>
        prev.map((h) => {
          let nextY = h.y + h.speed;
          if (nextY > 110) {
            nextY = -20; // Loop back to top
            return {
              ...h,
              y: nextY,
              x: Math.random() * 100,
            };
          }
          return { ...h, y: nextY };
        })
      );
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Galaxy Swirl Canvas Shader Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let starsList: Array<{
      x: number;
      y: number;
      radius: number;
      angle: number;
      distance: number;
      speed: number;
      color: string;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate stars for spiral galaxy
    const center = { x: canvas.width / 2, y: canvas.height / 2 };
    const colors = ["#f472b6", "#c084fc", "#818cf8", "#fde047", "#ffffff"];

    for (let i = 0; i < 200; i++) {
      const distance = Math.random() * (Math.min(canvas.width, canvas.height) * 0.6);
      const angle = Math.random() * Math.PI * 2;
      starsList.push({
        x: 0,
        y: 0,
        radius: Math.random() * 1.5 + 0.5,
        angle,
        distance,
        speed: (0.015 * (1 - distance / (Math.min(canvas.width, canvas.height) * 0.6))) + 0.002, // inner rotates faster
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const drawGalaxy = () => {
      ctx.fillStyle = "rgba(10, 4, 22, 0.15)"; // trails
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      starsList.forEach((star) => {
        star.angle += star.speed;
        
        // Calculate new spiral coordinate
        // Add a slight wave to make it feel like organic galaxy arms
        const currentDistance = star.distance + Math.sin(star.angle * 2) * 10;
        star.x = centerX + Math.cos(star.angle) * currentDistance;
        star.y = centerY + Math.sin(star.angle) * currentDistance;

        ctx.save();
        ctx.fillStyle = star.color;
        ctx.shadowBlur = 4;
        ctx.shadowColor = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(drawGalaxy);
    };
    drawGalaxy();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[99999] bg-[#07020d] overflow-hidden flex flex-col justify-between">
      {/* Galaxy Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Falling Hearts Rain */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {hearts.map((h) => (
          <div
            key={h.id}
            className="absolute text-rose-500/20"
            style={{
              top: `${h.y}%`,
              left: `${h.x}%`,
              fontSize: `${h.size}px`,
              transform: `rotate(${h.rotate}deg)`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      {/* Header with Go Back */}
      <div className="relative z-20 w-full px-6 py-6 flex items-center justify-between">
        <button
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-2 rounded-full glassmorphism text-pink-200 text-xs font-sans uppercase tracking-widest hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Back
        </button>
        <div className="flex items-center gap-1 text-romantic-gold">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="text-[10px] uppercase tracking-widest font-sans font-semibold">For Your Eyes Only</span>
        </div>
      </div>

      {/* Main Letter Card */}
      <div className="relative z-20 flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-2xl h-[70vh] max-h-[500px] rounded-3xl glassmorphism border border-pink-500/30 p-6 md:p-10 flex flex-col justify-between text-center relative overflow-hidden"
        >
          {/* Subtle gold grid/stars decorations */}
          <div className="absolute top-4 left-4 text-romantic-gold/20 text-xs">✦</div>
          <div className="absolute bottom-4 right-4 text-romantic-gold/20 text-xs">✦</div>

          <div className="flex justify-center mb-4">
            <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink/20 animate-heartbeat" />
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar py-4 px-2">
            <p className="font-handwritten text-2xl md:text-3xl text-pink-100 leading-relaxed whitespace-pre-wrap">
              {typedText}
              {!typingComplete && (
                <span className="inline-block w-1 h-6 ml-0.5 bg-romantic-pink animate-pulse" />
              )}
            </p>
          </div>

          {typingComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mt-6 font-serif text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-romantic-gold to-yellow-300 tracking-wider font-semibold filter drop-shadow-[0_0_10px_rgba(217,119,6,0.3)] animate-pulse"
            >
              Happy Birthday, My Forever ❤️
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Footer copyright */}
      <div className="relative z-20 py-6 text-center text-[10px] uppercase tracking-widest text-pink-300/10 font-sans pointer-events-none">
        A Galaxy of Love ♾️
      </div>
    </div>
  );
}
