"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Flame, Heart, Sparkles, RefreshCw } from "lucide-react";
import confetti from "canvas-confetti";

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [isMicActive, setIsMicActive] = useState(false);
  const [micDenied, setMicDenied] = useState(false);
  const [blowLevel, setBlowLevel] = useState(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Trigger Confetti
  const triggerConfetti = () => {
    // Left side burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.2, y: 0.6 }
    });
    // Right side burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { x: 0.8, y: 0.6 }
    });
    // Center big burst
    setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { x: 0.5, y: 0.5 }
      });
    }, 300);
  };

  const handleBlowOut = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    stopMicrophone();
    triggerConfetti();
  };

  const handleReset = () => {
    setCandlesLit(true);
    setBlowLevel(0);
  };

  // Start Mic Listening
  const startMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      setIsMicActive(true);
      setMicDenied(false);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const checkBlow = () => {
        if (!analyserRef.current || !candlesLit) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        // Average amplitude calculation
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;
        const normalized = Math.min(100, Math.floor((average / 128) * 100));
        setBlowLevel(normalized);

        // Blow detected above threshold
        if (normalized > 75) {
          handleBlowOut();
        } else {
          animationFrameRef.current = requestAnimationFrame(checkBlow);
        }
      };

      animationFrameRef.current = requestAnimationFrame(checkBlow);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      setMicDenied(true);
      setIsMicActive(false);
    }
  };

  // Stop Mic Listening
  const stopMicrophone = () => {
    setIsMicActive(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close();
    }
  };

  useEffect(() => {
    return () => {
      stopMicrophone();
    };
  }, []);

  const toggleMic = () => {
    if (isMicActive) {
      stopMicrophone();
    } else {
      startMicrophone();
    }
  };

  return (
    <section className="relative min-h-screen bg-[#0d0716] py-24 px-6 overflow-hidden flex flex-col items-center justify-center select-none">
      {/* Background soft glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.06),transparent_60%)]" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-pink-500/5 blur-[120px] pointer-events-none" />

      <div className="z-10 text-center max-w-xl mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-4"
        >
          Make a Wish
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-pink-300/80 text-sm md:text-base font-sans tracking-wide"
        >
          Close your eyes, make a beautiful wish, and blow out the candles.
        </motion.p>
      </div>

      {/* Interactive Birthday Cake Container */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center justify-center">
        
        {/* SVG Cake */}
        <div className="relative w-64 h-72 flex items-center justify-center">
          <svg viewBox="0 0 200 240" className="w-full h-full filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
            
            {/* Candle 1 */}
            <g transform="translate(60, 30)">
              <rect x="0" y="0" width="6" height="35" fill="#f472b6" rx="2" />
              <rect x="2" y="0" width="2" height="35" fill="#db2777" />
              {candlesLit && (
                <path
                  d="M3,-1 C-1,-5 3,-15 3,-15 C3,-15 7,-5 3,-1"
                  fill="#f59e0b"
                  className="animate-pulse origin-bottom"
                  style={{ animationDuration: "0.4s", filter: "drop-shadow(0 0 4px #ef4444)" }}
                />
              )}
            </g>

            {/* Candle 2 (Center) */}
            <g transform="translate(97, 20)">
              <rect x="0" y="0" width="6" height="40" fill="#a855f7" rx="2" />
              <rect x="2" y="0" width="2" height="40" fill="#7c3aed" />
              {candlesLit && (
                <path
                  d="M3,-1 C-1,-5 3,-15 3,-15 C3,-15 7,-5 3,-1"
                  fill="#fbbf24"
                  className="animate-pulse origin-bottom"
                  style={{ animationDuration: "0.5s", filter: "drop-shadow(0 0 6px #f97316)" }}
                />
              )}
            </g>

            {/* Candle 3 */}
            <g transform="translate(134, 30)">
              <rect x="0" y="0" width="6" height="35" fill="#38bdf8" rx="2" />
              <rect x="2" y="0" width="2" height="35" fill="#0284c7" />
              {candlesLit && (
                <path
                  d="M3,-1 C-1,-5 3,-15 3,-15 C3,-15 7,-5 3,-1"
                  fill="#f59e0b"
                  className="animate-pulse origin-bottom"
                  style={{ animationDuration: "0.35s", filter: "drop-shadow(0 0 4px #ef4444)" }}
                />
              )}
            </g>

            {/* Top Layer Cream / Drips */}
            <path d="M40,75 C40,75 55,65 100,65 C145,65 160,75 160,75 L160,95 C160,95 150,105 135,100 C120,95 110,105 100,100 C90,95 80,105 65,100 C50,95 40,95 40,95 Z" fill="#fff" />
            
            {/* Top Layer Cake */}
            <rect x="40" y="75" width="120" height="40" fill="#f43f5e" rx="6" />
            <path d="M40,75 L160,75 L160,85 C140,88 120,80 100,85 C80,80 60,88 40,85 Z" fill="#fb7185" />
            
            {/* Top Layer Toppings (Strawberries) */}
            <circle cx="55" cy="72" r="5" fill="#be123c" />
            <circle cx="75" cy="71" r="4" fill="#be123c" />
            <circle cx="100" cy="70" r="6" fill="#be123c" />
            <circle cx="125" cy="71" r="4" fill="#be123c" />
            <circle cx="145" cy="72" r="5" fill="#be123c" />

            {/* Bottom Layer Cream Drips */}
            <path d="M20,115 C20,115 40,105 100,105 C160,105 180,115 180,115 L180,140 C180,140 165,155 145,145 C125,135 115,155 100,145 C85,135 75,155 55,145 C35,135 20,140 20,140 Z" fill="#fff" />

            {/* Bottom Layer Cake */}
            <rect x="20" y="115" width="160" height="60" fill="#4c1d95" rx="8" />
            {/* Cake inner decoration */}
            <rect x="20" y="135" width="160" height="12" fill="#d97706" /> {/* Gold frosting line */}
            <path d="M20,115 L180,115 L180,128 C155,132 130,120 100,128 C70,120 45,132 20,128 Z" fill="#6d28d9" />

            {/* Stand / Plate */}
            <rect x="10" y="175" width="180" height="10" fill="#ebdcb9" rx="4" />
            <path d="M50,185 L150,185 L130,205 L70,205 Z" fill="#d5c396" />
          </svg>

          {/* Candle smoke animation after blowout */}
          <AnimatePresence>
            {!candlesLit && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: [0, 0.6, 0], y: -80, x: [-5, 5, -2] }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-12 text-gray-300/40 pointer-events-none select-none"
              >
                <span className="text-xl">~</span>
                <span className="text-xl">~</span>
                <span className="text-xl">~</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Control Box */}
        <div className="mt-8 flex flex-col items-center gap-4 w-full">
          
          <div className="flex gap-4">
            {candlesLit ? (
              <button
                onClick={handleBlowOut}
                className="relative group px-8 py-3.5 rounded-full text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer bg-gradient-to-r from-pink-500 to-romantic-purple hover:shadow-[0_0_25px_rgba(236,72,153,0.4)]"
              >
                <span className="relative flex items-center gap-2 text-sm uppercase tracking-wider">
                  Blow Out Candles 🕯️
                </span>
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-full text-sm font-medium glassmorphism text-pink-200 flex items-center gap-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Relight Candles
              </button>
            )}

            {/* Microphone Toggle Button */}
            {candlesLit && (
              <button
                onClick={toggleMic}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border cursor-pointer ${
                  isMicActive
                    ? "bg-pink-600 border-pink-500 text-white animate-pulse"
                    : "glassmorphism border-white/20 text-pink-300 hover:bg-white/5"
                }`}
                title={isMicActive ? "Disable Mic Blow" : "Enable Mic Blow"}
              >
                {isMicActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
            )}
          </div>

          {/* Voice Blow Level Indicator */}
          <AnimatePresence>
            {isMicActive && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="w-2/3 flex flex-col items-center gap-1.5"
              >
                <span className="text-xs text-pink-300/80 font-sans">
                  Blow into your mic! Threshold: {blowLevel}% / 75%
                </span>
                <div className="w-full h-2 bg-purple-950 rounded-full overflow-hidden border border-purple-500/20">
                  <div
                    className="h-full bg-gradient-to-r from-romantic-pink to-romantic-gold transition-all duration-75"
                    style={{ width: `${blowLevel}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {micDenied && (
            <p className="text-xs text-red-400 font-sans text-center px-4">
              Microphone access blocked. Please use the manual Blow Out button!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
