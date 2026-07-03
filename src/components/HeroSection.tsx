"use client";

import { motion } from "framer-motion";
import { Heart, ChevronDown, Sparkles } from "lucide-react";
import { config } from "@/config";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  onNext: () => void;
}

export default function HeroSection({ onNext }: HeroSectionProps) {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number; rotate: number }>>([]);

  useEffect(() => {
    // Generate random rose petals and floating hearts positions
    const items = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 6,
      size: Math.random() * 20 + 10,
      rotate: Math.random() * 360,
    }));
    setPetals(items);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0f0718] px-6 select-none">
      {/* Background soft glow and starry particles */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(139,92,246,0.1),transparent_50%)]" />
      
      {/* Floating Rose Petals / Hearts container */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ y: -50, x: `${petal.left}vw`, opacity: 0, rotate: petal.rotate }}
            animate={{
              y: "105vh",
              x: [
                `${petal.left}vw`,
                `${petal.left + (petal.id % 2 === 0 ? 5 : -5)}vw`,
                `${petal.left}vw`
              ],
              opacity: [0, 1, 1, 0],
              rotate: petal.rotate + 360,
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute"
            style={{ width: petal.size, height: petal.size }}
          >
            {petal.id % 3 === 0 ? (
              // Pink Heart
              <Heart 
                className="w-full h-full text-pink-500/30 fill-pink-500/20" 
                style={{ filter: "drop-shadow(0 0 5px rgba(236,72,153,0.3))" }} 
              />
            ) : petal.id % 3 === 1 ? (
              // Golden Sparkle
              <Sparkles className="w-full h-full text-romantic-gold/30 animate-pulse" />
            ) : (
              // Red Rose Petal SVG
              <svg viewBox="0 0 24 24" className="w-full h-full fill-rose-500/30">
                <path d="M12 2C8 2 4 6 4 10c0 4.5 4.5 9 8 12 3.5-3 8-7.5 8-12 0-4-4-8-8-8z" />
              </svg>
            )}
          </motion.div>
        ))}
      </div>

      {/* Main Hero Card */}
      <div className="z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="p-8 md:p-12 rounded-3xl glassmorphism relative overflow-hidden"
        >
          {/* Subtle gold corner borders */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-romantic-gold/50 rounded-tl-3xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-romantic-gold/50 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-romantic-gold/50 rounded-bl-3xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-romantic-gold/50 rounded-br-3xl" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="flex justify-center mb-6"
          >
            <Heart className="w-20 h-20 text-romantic-pink fill-romantic-pink/10 animate-heartbeat filter drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-sm md:text-base uppercase tracking-widest text-pink-300 font-medium mb-3"
          >
            Happy Birthday, My Queen
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-6 drop-shadow-sm leading-tight"
          >
            My Beautiful {config.girlfriendName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="text-lg md:text-xl font-handwritten text-pink-100 max-w-xl mx-auto italic mb-8"
          >
            &quot;In your eyes, I found my home. In your heart, I found my love.&quot;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <button
              onClick={onNext}
              className="relative group px-10 py-4 rounded-full text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(236,72,153,0.5)] active:scale-95 cursor-pointer bg-gradient-to-r from-romantic-pink via-pink-600 to-romantic-purple"
            >
              {/* Gold glow hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-romantic-gold to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center justify-center gap-3 tracking-wider text-sm uppercase">
                Open Your Surprise
                <Heart className="w-4 h-4 fill-white" />
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        onClick={onNext}
        className="absolute bottom-8 flex flex-col items-center gap-1 cursor-pointer z-10 text-pink-300/60"
      >
        <span className="text-xs uppercase tracking-widest font-sans">Scroll to Discover</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.div>
    </section>
  );
}
