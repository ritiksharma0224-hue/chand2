"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart } from "lucide-react";
import { config } from "@/config";

interface MessageStar {
  id: number;
  top: number; // percentage
  left: number; // percentage
  message: string;
  size: number;
  delay: number;
}

export default function StarryNight() {
  const [stars, setStars] = useState<MessageStar[]>([]);
  const [bgStars, setBgStars] = useState<Array<{ id: number; top: number; left: number; size: number; delay: number }>>([]);
  const [activeMessage, setActiveMessage] = useState<{ id: number; message: string; top: number; left: number } | null>(null);


  useEffect(() => {
    // Generate background twinkling stars
    const bg = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      top: Math.random() * 90 + 5,
      left: Math.random() * 90 + 5,
      size: Math.random() * 2.5 + 1,
      delay: Math.random() * 3,
    }));
    setBgStars(bg);

    // Generate clickable message stars
    const messages = config.starryMessages;
    const msgStars = messages.map((msg, i) => {
      // Keep them separated in grid areas to avoid overlaps
      const row = Math.floor(i / 4); // 0 or 1
      const col = i % 4; // 0, 1, 2, 3
      const top = 20 + row * 40 + Math.random() * 15;
      const left = 15 + col * 20 + Math.random() * 10;

      return {
        id: i,
        top,
        left,
        message: msg,
        size: Math.random() * 6 + 18, // 18px to 24px
        delay: Math.random() * 2,
      };
    });
    setStars(msgStars);
  }, []);



  const handleStarClick = (star: MessageStar, e: React.MouseEvent) => {
    e.stopPropagation();
    // Toggle active message or show new one
    if (activeMessage && activeMessage.id === star.id) {
      setActiveMessage(null);
    } else {
      setActiveMessage({
        id: star.id,
        message: star.message,
        top: star.top,
        left: star.left,
      });
    }
  };

  return (
    <section 
      onClick={() => setActiveMessage(null)}
      className="relative min-h-screen bg-[#0a0412] py-24 px-6 overflow-hidden flex flex-col items-center justify-center select-none"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09030f] via-[#0b0514] to-[#0a0412]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none" />

      {/* Shooting Star effect */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="absolute w-[2px] h-[80px] bg-gradient-to-b from-white to-transparent opacity-0 pointer-events-none"
          style={{
            top: `${Math.random() * 40}%`,
            left: `${Math.random() * 80 + 10}%`,
            transform: "rotate(-45deg)",
            animation: `shooting-star ${Math.random() * 8 + 8}s linear infinite`,
            animationDelay: `${i * 3}s`,
          }}
        />
      ))}

      {/* Tiny background twinkling stars */}
      {bgStars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full opacity-40 animate-pulse"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${Math.random() * 2 + 1.5}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}



      <div className="z-10 text-center max-w-xl mb-12 pointer-events-none">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-pink-200 to-indigo-200 mb-4"
        >
          Starry Sky of Love
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-pink-200/60 text-xs md:text-sm font-sans tracking-wide"
        >
          Tap the glowing golden stars to unlock the secret messages written in the heavens.
        </motion.p>
      </div>

      {/* Clickable Large Stars */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {stars.map((star) => (
          <motion.button
            key={star.id}
            onClick={(e) => handleStarClick(star, e)}
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.3, zIndex: 30 }}
            className="absolute cursor-pointer flex items-center justify-center p-2 focus:outline-none pointer-events-auto"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
            }}
          >
            <div className="relative">
              <Star 
                className="text-romantic-gold fill-romantic-gold/20 animate-pulse hover:fill-romantic-gold transition-all duration-300"
                style={{ 
                  width: `${star.size}px`, 
                  height: `${star.size}px`,
                  filter: "drop-shadow(0 0 8px rgba(217,119,6,0.8))",
                  animationDuration: `${star.id % 2 === 0 ? 2 : 3.5}s`
                }}
              />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Glowing Message Popups */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              top: `${activeMessage.top > 70 ? activeMessage.top - 12 : activeMessage.top + 5}%`,
              left: `${activeMessage.left > 80 ? activeMessage.left - 25 : activeMessage.left - 10}%`,
              transform: "translateX(-50%)",
            }}
            className="z-40 w-[240px] p-4 rounded-2xl glassmorphism border border-romantic-gold/30 shadow-2xl text-center select-none"
          >
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#110620] border-t border-l border-romantic-gold/30 rotate-45" />
            <div className="flex justify-center mb-1 text-romantic-pink">
              <Heart className="w-4 h-4 fill-romantic-pink animate-pulse" />
            </div>
            <p className="text-sm text-pink-100 font-sans leading-relaxed">
              {activeMessage.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shooting star CSS animation */}
      <style>{`
        @keyframes shooting-star {
          0% {
            transform: translate(0, 0) rotate(-45deg);
            opacity: 0;
          }
          1% {
            opacity: 1;
          }
          4% {
            transform: translate(-300px, 300px) rotate(-45deg);
            opacity: 0;
          }
          100% {
            transform: translate(-300px, 300px) rotate(-45deg);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
