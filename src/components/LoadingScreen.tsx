"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [text, setText] = useState("");
  const [showButton, setShowButton] = useState(false);
  const fullText = "Someone very special deserves something magical...";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setShowButton(true);
        }, 800);
      }
    }, 75);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0f0718] overflow-hidden">
      {/* Background Twinkling Stars */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(88,28,135,0.15),transparent)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-ping"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="text-center px-6 max-w-lg z-10 select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative inline-block mb-8"
        >
          <Heart className="w-16 h-16 text-romantic-pink fill-romantic-pink/20 animate-heartbeat filter drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]" />
          <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-romantic-gold animate-spin" style={{ animationDuration: '8s' }} />
        </motion.div>

        <h1 className="h-16 text-xl md:text-2xl font-serif text-pink-100 tracking-wide leading-relaxed">
          {text}
          <span className="animate-pulse text-romantic-pink font-bold">|</span>
        </h1>

        <AnimatePresence>
          {showButton && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="mt-12"
            >
              <button
                onClick={onComplete}
                className="relative group px-8 py-3 rounded-full text-white font-medium glassmorphism overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(236,72,153,0.4)] active:scale-95"
              >
                {/* Glowing border outline */}
                <div className="absolute inset-0 bg-gradient-to-r from-romantic-pink via-romantic-purple to-romantic-gold opacity-30 group-hover:opacity-60 transition-opacity" />
                <span className="relative flex items-center gap-2 text-sm uppercase tracking-widest text-pink-100">
                  Begin the Magic
                  <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink animate-pulse" />
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating particles bottom decorative */}
      <div className="absolute bottom-10 left-10 text-pink-300/20 text-xs font-serif italic select-none">
        Created for my princess
      </div>
    </div>
  );
}
