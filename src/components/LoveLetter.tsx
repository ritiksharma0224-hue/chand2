"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X, Sparkles } from "lucide-react";
import { config } from "@/config";

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [typingComplete, setTypingComplete] = useState(false);

  const letterText = config.letterText;

  useEffect(() => {
    if (!showLetter) {
      setTypedText("");
      setTypingComplete(false);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < letterText.length) {
        setTypedText(letterText.slice(0, index + 1));
        index++;
      } else {
        setTypingComplete(true);
        clearInterval(interval);
      }
    }, 25); // Typing speed

    return () => clearInterval(interval);
  }, [showLetter, letterText]);

  const handleOpen = () => {
    setIsOpen(true);
    // Wait for the envelope flap to open before sliding up the paper
    setTimeout(() => {
      setShowLetter(true);
    }, 800);
  };

  const handleClose = () => {
    setShowLetter(false);
    setTimeout(() => {
      setIsOpen(false);
    }, 500);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#0d0716] py-20 px-6 overflow-hidden select-none">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.1),transparent_60%)]" />
      <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-pink-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="z-10 text-center max-w-2xl mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-rose-300 mb-4"
        >
          A Letter For You
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-pink-300/80 text-sm md:text-base font-sans tracking-wide"
        >
          Tap the wax seal to open a message straight from my heart.
        </motion.p>
      </div>

      {/* 3D Envelope Container */}
      <div className="relative z-10 w-[320px] h-[200px] md:w-[400px] md:h-[250px] perspective-[1000px] cursor-pointer">
        <motion.div
          initial={{ rotateX: 10, rotateY: -10 }}
          animate={{
            rotateY: isOpen ? 0 : [ -10, 10, -10 ],
            rotateX: isOpen ? 0 : [ 10, 5, 10 ]
          }}
          transition={{
            rotateY: isOpen ? { duration: 0.8 } : { duration: 6, repeat: Infinity, ease: "easeInOut" },
            rotateX: isOpen ? { duration: 0.8 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
          onClick={!isOpen ? handleOpen : undefined}
          className="relative w-full h-full preserve-3d transition-transform duration-500"
        >
          {/* Back of the envelope (Darker inside) */}
          <div className="absolute inset-0 bg-purple-950/40 border border-pink-500/20 rounded-xl shadow-2xl backdrop-blur-sm z-0" />

          {/* Letter Paper inside the envelope (slides out) */}
          <motion.div
            animate={{
              y: isOpen ? (showLetter ? -100 : -40) : 0,
              scale: isOpen ? (showLetter ? 0.95 : 0.9) : 0.8,
              opacity: isOpen ? 1 : 0
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute top-4 left-4 right-4 h-full bg-[#fdfaf2] border border-amber-200/50 rounded-lg shadow-md z-10 flex flex-col p-4 text-[#4a2e1d] font-handwritten overflow-hidden select-none"
          >
            <div className="text-xs font-sans tracking-widest text-[#a855f7]/60 uppercase border-b border-[#ebdcb9]/60 pb-1 mb-2">
              To My Princess
            </div>
            <div className="text-sm leading-relaxed overflow-hidden text-ellipsis whitespace-nowrap">
              {config.letterText.slice(0, 80)}...
            </div>
          </motion.div>

          {/* Flaps of the Envelope */}
          {/* Left flap */}
          <div className="absolute inset-0 bg-transparent border-t-[100px] border-b-[100px] border-l-[160px] md:border-t-[125px] md:border-b-[125px] md:border-l-[200px] border-t-transparent border-b-transparent border-l-purple-900/50 rounded-l-xl z-20 pointer-events-none" />

          {/* Right flap */}
          <div className="absolute inset-0 bg-transparent border-t-[100px] border-b-[100px] border-r-[160px] md:border-t-[125px] md:border-b-[125px] md:border-r-[200px] border-t-transparent border-b-transparent border-r-purple-900/50 rounded-r-xl z-20 pointer-events-none" />

          {/* Bottom flap */}
          <div className="absolute inset-0 bg-transparent border-r-[160px] border-l-[160px] border-b-[100px] md:border-r-[200px] md:border-l-[200px] md:border-b-[125px] border-r-transparent border-l-transparent border-b-purple-900/60 rounded-b-xl z-30 pointer-events-none" />

          {/* Top Flap (opens up) */}
          <motion.div
            style={{ originY: 0 }}
            animate={{ rotateX: isOpen ? 180 : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-transparent border-r-[160px] border-l-[160px] border-t-[100px] md:border-r-[200px] md:border-l-[200px] md:border-t-[125px] border-r-transparent border-l-transparent border-t-purple-800/80 rounded-t-xl z-40 pointer-events-none"
          />

          {/* Wax Seal / Heart Button (Fades out when open) */}
          {!isOpen && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-rose-600 to-romantic-pink border-2 border-romantic-gold shadow-lg hover:scale-110 active:scale-95 transition-transform duration-300">
              <Heart className="w-6 h-6 md:w-8 md:h-8 text-white fill-white animate-pulse" />
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-romantic-gold animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          )}
        </motion.div>
      </div>

      {/* Expanded Lightbox Letter */}
      <AnimatePresence>
        {showLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50, rotate: -2 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, y: 50, rotate: 2 }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="relative w-full max-w-xl h-[85vh] max-h-[650px] bg-[#fefcf8] border-2 border-amber-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-[#3f2214]"
            >
              {/* Paper Lines background */}
              <div 
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: "linear-gradient(#4a2e1d 1px, transparent 1px)",
                  backgroundSize: "100% 28px",
                  paddingTop: "40px"
                }}
              />

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#ebdcb9]/40 hover:bg-[#ebdcb9]/80 flex items-center justify-center text-[#4a2e1d] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Envelope details on expanded letter */}
              <div className="px-8 pt-8 pb-3 flex items-center justify-between border-b border-[#ebdcb9]/60 select-none">
                <span className="text-xs uppercase tracking-widest font-sans font-semibold text-[#a855f7]">
                  From: Your Love
                </span>
                <Heart className="w-5 h-5 text-red-500 fill-red-500 animate-pulse" />
              </div>

              {/* Typed Handwriting Text Area */}
              <div className="flex-1 overflow-y-auto no-scrollbar px-8 py-6 font-handwritten text-xl md:text-2xl leading-relaxed whitespace-pre-wrap">
                {typedText}
                {!typingComplete && (
                  <span className="inline-block w-1.5 h-6 ml-0.5 bg-rose-600 animate-pulse" />
                )}
              </div>

              {/* Bottom gold seal */}
              <div className="px-8 py-4 bg-[#ebdcb9]/20 border-t border-[#ebdcb9]/40 flex justify-between items-center text-xs font-sans text-amber-900/60 select-none">
                <span>Made for {config.girlfriendNickname}</span>
                <span>♾️ Forever Yours</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
