"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Heart, Sparkles, Smile } from "lucide-react";

interface SurpriseItem {
  id: number;
  type: "balloon" | "chocolate" | "heart" | "teddy" | "flower";
  label: string;
  left: number; // percentage
  delay: number;
  color: string;
  scale: number;
}

export default function GiftBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [showContents, setShowContents] = useState(false);

  const surprises: SurpriseItem[] = [
    { id: 1, type: "balloon", label: "🎈", left: 15, delay: 0.2, color: "#ec4899", scale: 1.2 },
    { id: 2, type: "balloon", label: "🎈", left: 75, delay: 0.6, color: "#a855f7", scale: 1.4 },
    { id: 3, type: "balloon", label: "🎈", left: 50, delay: 1, color: "#d97706", scale: 1.1 },
    { id: 4, type: "teddy", label: "🧸", left: 25, delay: 0.5, color: "#d97706", scale: 1.3 },
    { id: 5, type: "chocolate", label: "🍫", left: 65, delay: 0.8, color: "#be123c", scale: 1.2 },
    { id: 6, type: "flower", label: "🌸", left: 10, delay: 1.2, color: "#ec4899", scale: 1.0 },
    { id: 7, type: "flower", label: "🌹", left: 85, delay: 0.4, color: "#e11d48", scale: 1.1 },
    { id: 8, type: "heart", label: "❤️", left: 40, delay: 0.7, color: "#f43f5e", scale: 1.5 },
  ];

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      setShowContents(true);
    }, 600);
  };

  return (
    <section className="relative min-h-screen bg-[#0f0718] py-24 px-6 overflow-hidden flex flex-col items-center justify-center select-none">
      {/* Background soft glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.06),transparent_60%)]" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="z-10 text-center max-w-xl mb-16 pointer-events-none">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-4"
        >
          A Special Gift
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-pink-300/80 text-sm md:text-base font-sans tracking-wide"
        >
          Every princess deserves a box of treasures. Click the gift to unlock yours.
        </motion.p>
      </div>

      {/* Interactive Gift Box container */}
      <div className="relative z-10 w-64 h-64 flex items-center justify-center">
        
        {/* Gift Box animation wrapper */}
        <div onClick={handleOpen} className={`relative cursor-pointer transition-transform duration-300 ${!isOpen ? "hover:scale-105" : ""}`}>
          
          {/* Lid (Pops up and rotates on click) */}
          <motion.div
            animate={
              isOpen
                ? { y: -80, x: 20, rotate: 25, opacity: 0 }
                : { y: 0, x: 0, rotate: 0 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute top-[32px] left-[32px] w-[136px] h-[36px] bg-gradient-to-r from-pink-500 to-pink-600 rounded-t-lg z-30 shadow-md flex items-center justify-center border-b border-pink-400/30"
          >
            {/* Gold Lid Ribbon horizontal */}
            <div className="absolute left-1/2 -translate-x-1/2 w-[24px] h-full bg-romantic-gold border-x border-amber-500/20" />
            {/* Ribbon Bow */}
            <div className="absolute -top-[16px] left-1/2 -translate-x-1/2 w-10 h-6 flex items-center justify-center pointer-events-none">
              <div className="w-5 h-5 bg-romantic-gold rounded-full border border-amber-500/20 rotate-45 -mr-1" />
              <div className="w-5 h-5 bg-romantic-gold rounded-full border border-amber-500/20 -rotate-45 -ml-1" />
              <div className="absolute w-4 h-4 bg-amber-500 rounded-full border border-romantic-gold z-10" />
            </div>
          </motion.div>

          {/* Main Box Body */}
          <div className="w-[200px] h-[200px] flex items-center justify-center">
            {/* Front Panel */}
            <div className="w-[128px] h-[128px] bg-gradient-to-tr from-pink-600 to-pink-700 rounded-b-xl relative shadow-2xl border-t border-pink-500/30 z-20">
              {/* Gold Ribbon Vertical */}
              <div className="absolute left-1/2 -translate-x-1/2 h-full w-[24px] bg-romantic-gold border-x border-amber-500/20" />
              {/* Front gift box tag */}
              {!isOpen && (
                <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-md border border-white/20 flex items-center gap-1 shadow-inner select-none">
                  <Gift className="w-3.5 h-3.5 text-romantic-gold animate-bounce" />
                  <span className="text-[10px] text-pink-100 font-sans tracking-widest font-semibold uppercase">Open</span>
                </div>
              )}
            </div>
          </div>

          {/* Sparkles around closed box */}
          {!isOpen && (
            <div className="absolute -inset-4 pointer-events-none">
              <Sparkles className="absolute top-4 left-4 w-4 h-4 text-romantic-gold animate-pulse" />
              <Sparkles className="absolute bottom-8 right-6 w-5 h-5 text-pink-300 animate-bounce" />
            </div>
          )}
        </div>

        {/* Surprise elements emerging after opening */}
        <AnimatePresence>
          {showContents && (
            <>
              {/* Central spinning diamond ring */}
              <motion.div
                initial={{ scale: 0, y: 0, rotate: 0 }}
                animate={{ scale: 1, y: -160, rotate: 360 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.2 }}
                className="absolute z-40 flex flex-col items-center select-none"
              >
                {/* Glowing light behind ring */}
                <div className="absolute -inset-4 bg-pink-500/20 rounded-full blur-xl animate-pulse" />
                
                {/* Ring SVG Wrapper */}
                <div className="relative w-28 h-28 flex items-center justify-center p-4 bg-white/5 rounded-full border border-pink-500/20 backdrop-blur-md shadow-2xl animate-bounce" style={{ animationDuration: '3s' }}>
                  {/* Floating sparkly particle icons */}
                  <Sparkles className="absolute top-2 right-2 w-4 h-4 text-romantic-gold animate-spin" />
                  <Heart className="absolute bottom-2 left-2 w-4 h-4 text-romantic-pink animate-pulse" />

                  {/* Gold Ring with Diamond */}
                  <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(253,224,71,0.6)]">
                    {/* Ring band */}
                    <circle cx="50" cy="60" r="22" fill="none" stroke="#d97706" strokeWidth="6" />
                    <circle cx="50" cy="60" r="22" fill="none" stroke="#fbbf24" strokeWidth="2" />
                    {/* Setting */}
                    <path d="M50,33 L42,25 L58,25 Z" fill="#d97706" />
                    {/* Diamond */}
                    <polygon points="50,12 36,25 64,25" fill="#e0f2fe" />
                    <polygon points="50,12 44,25 56,25" fill="#f8fafc" />
                    <polygon points="50,12 49,25 51,25" fill="#fff" />
                    {/* Diamond Sparkle facets */}
                    <polygon points="36,25 44,25 50,35" fill="#38bdf8" opacity="0.6" />
                    <polygon points="64,25 56,25 50,35" fill="#0284c7" opacity="0.6" />
                    <polygon points="44,25 56,25 50,35" fill="#bae6fd" opacity="0.8" />
                  </svg>
                </div>
                <span className="mt-2 text-xs uppercase tracking-widest text-romantic-gold font-sans font-bold filter drop-shadow-[0_0_5px_rgba(217,119,6,0.5)]">
                  My Forever Love 💍
                </span>
              </motion.div>

              {/* Floating Balloons, teddy, chocolates */}
              {surprises.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ y: 0, x: 0, opacity: 0, scale: 0 }}
                  animate={{
                    y: -window.innerHeight - 20, // Ascend beyond screen
                    x: [0, (item.id % 2 === 0 ? 30 : -30), (item.id % 3 === 0 ? -15 : 15)],
                    opacity: [0, 1, 1, 0],
                    scale: item.scale,
                  }}
                  transition={{
                    duration: 5,
                    delay: item.delay,
                    ease: "easeOut",
                  }}
                  className="absolute z-10 text-4xl"
                  style={{
                    left: `${item.left}%`,
                  }}
                >
                  {item.label}
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
