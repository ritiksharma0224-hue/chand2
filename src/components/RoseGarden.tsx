"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { config } from "@/config";

function RoseItem({ index }: { index: number }) {
  const [isBloomed, setIsBloomed] = useState(false);

  const handleBloom = () => {
    setIsBloomed(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay: index * 0.3, type: "spring" }}
      className="flex flex-col items-center group cursor-pointer"
      onClick={handleBloom}
    >
      {/* Blooming Rose SVG Vector */}
      <div className="relative w-40 h-40 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full filter drop-shadow-[0_0_12px_rgba(244,63,94,0.3)] group-hover:drop-shadow-[0_0_20px_rgba(244,63,94,0.6)] transition-all duration-500"
        >
          {/* Stem (Draws on view) */}
          <motion.path
            d="M50,90 Q48,70 50,45"
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: index * 0.2 }}
          />

          {/* Leaf Left */}
          <motion.path
            d="M49,70 C35,68 30,58 49,60"
            fill="#059669"
            initial={{ scale: 0, originX: 0.5, originY: 0.7 }}
            animate={{ scale: isBloomed ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          />

          {/* Leaf Right */}
          <motion.path
            d="M51,55 C65,58 70,48 51,50"
            fill="#059669"
            initial={{ scale: 0, originX: 0.5, originY: 0.55 }}
            animate={{ scale: isBloomed ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          {/* Outer Petals (Blooms) */}
          <motion.g
            initial={{ scale: 0, originX: 0.5, originY: 0.45 }}
            animate={{ scale: isBloomed ? 1 : 0 }}
            transition={{ duration: 1.5, type: "spring" }}
          >
            <circle cx="50" cy="45" r="16" fill="#be123c" />
            <path d="M50,29 C38,29 32,45 50,57 C68,45 62,29 50,29 Z" fill="#e11d48" />
            <path d="M50,33 C42,33 37,45 50,54 C63,45 58,33 50,33 Z" fill="#f43f5e" />
            <path d="M50,36 C45,36 42,45 50,51 C58,45 55,36 50,36 Z" fill="#fda4af" />
          </motion.g>

          {/* Inner Bud */}
          <motion.circle
            cx="50"
            cy="44"
            r="4"
            fill="#fff1f2"
            initial={{ scale: 0 }}
            animate={{ scale: isBloomed ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          />
        </svg>

        {/* Heart floating up repeatedly from rose when bloomed */}
        <AnimatePresence>
          {isBloomed && (
            <motion.div
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], y: -50 }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              className="absolute top-0 pointer-events-none"
            >
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500/60 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className="text-xs uppercase tracking-widest text-pink-300/60 mt-3 group-hover:text-pink-300 transition-colors font-sans">
        {isBloomed ? "Bloomed ❤️" : "Tap to Bloom 🌹"}
      </span>
    </motion.div>
  );
}

export default function RoseGarden() {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const quotes = config.quotes;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000); // Shift quote every 6s
    return () => clearInterval(timer);
  }, [quotes.length]);

  return (
    <section className="relative min-h-screen bg-[#0f0718] py-24 px-6 overflow-hidden flex flex-col items-center justify-center select-none">
      {/* Background radial soft rose glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.08),transparent_60%)]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-rose-500/5 blur-[140px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-pink-500/5 blur-[140px] pointer-events-none" />

      {/* Rotating Quote Container */}
      <div className="z-10 w-full max-w-3xl text-center mb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative px-8 py-12 rounded-3xl glassmorphism"
        >
          {/* Decorative Corner Stars */}
          <span className="absolute top-4 left-4 text-romantic-gold/40 text-xs">✦</span>
          <span className="absolute top-4 right-4 text-romantic-gold/40 text-xs">✦</span>
          <span className="absolute bottom-4 left-4 text-romantic-gold/40 text-xs">✦</span>
          <span className="absolute bottom-4 right-4 text-romantic-gold/40 text-xs">✦</span>

          <div className="h-[120px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentQuoteIndex}
                initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
                transition={{ duration: 0.8 }}
                className="text-xl md:text-2xl font-serif text-pink-100 italic leading-relaxed"
              >
                &ldquo;{quotes[currentQuoteIndex]}&rdquo;
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex items-center justify-center gap-2 text-romantic-pink"
          >
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-romantic-pink" />
            <Heart className="w-4 h-4 fill-romantic-pink/40 animate-pulse" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-romantic-pink" />
          </motion.div>
        </motion.div>
      </div>

      {/* Interactive Blooming Rose SVG Grid */}
      <div className="relative z-10 w-full max-w-5xl flex flex-wrap justify-around items-center gap-12 px-4 mt-8">
        {[...Array(3)].map((_, i) => {
          return <RoseItem key={i} index={i} />;
        })}
      </div>

      {/* Flapping Butterflies container */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { id: 1, left: 10, top: 40, delay: 0, duration: 18 },
          { id: 2, left: 80, top: 20, delay: 4, duration: 22 },
          { id: 3, left: 45, top: 75, delay: 8, duration: 20 },
        ].map((butterfly) => (
          <motion.div
            key={butterfly.id}
            initial={{ 
              x: `${butterfly.left}vw`, 
              y: `${butterfly.top + 20}vh`, 
              opacity: 0, 
              scale: 0.8 
            }}
            animate={{
              x: [
                `${butterfly.left}vw`, 
                `${butterfly.left + 15}vw`, 
                `${butterfly.left - 10}vw`, 
                `${butterfly.left}vw`
              ],
              y: [
                `${butterfly.top}vh`, 
                `${butterfly.top - 15}vh`, 
                `${butterfly.top + 10}vh`, 
                `${butterfly.top}vh`
              ],
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: butterfly.duration,
              delay: butterfly.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute z-20 flex items-center justify-center w-8 h-8"
          >
            {/* Butterfly wings structure */}
            <div className="flex relative">
              {/* Left wing */}
              <div 
                className="w-4 h-4 bg-gradient-to-l from-romantic-pink to-rose-400 rounded-tl-full rounded-br-full shadow-lg origin-right"
                style={{
                  animation: "flap-left 0.25s ease-in-out infinite alternate"
                }}
              />
              {/* Body */}
              <div className="w-1 h-5 bg-romantic-gold rounded-full z-10 -mx-0.5" />
              {/* Right wing */}
              <div 
                className="w-4 h-4 bg-gradient-to-r from-romantic-pink to-rose-400 rounded-tr-full rounded-bl-full shadow-lg origin-left"
                style={{
                  animation: "flap-right 0.25s ease-in-out infinite alternate"
                }}
              />
            </div>

            {/* Custom Butterfly Flap Keyframes injection via style */}
            <style>{`
              @keyframes flap-left {
                from { transform: scaleX(1); }
                to { transform: scaleX(0.1); }
              }
              @keyframes flap-right {
                from { transform: scaleX(1); }
                to { transform: scaleX(0.1); }
              }
            `}</style>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
