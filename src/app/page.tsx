"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import BackgroundMusic from "@/components/BackgroundMusic";
import HeartCursor from "@/components/HeartCursor";
import HeroSection from "@/components/HeroSection";
import LoveLetter from "@/components/LoveLetter";
import WhyILoveYou from "@/components/WhyILoveYou";
import RoseGarden from "@/components/RoseGarden";
import StarryNight from "@/components/StarryNight";
import BirthdayCake from "@/components/BirthdayCake";
import GiftBox from "@/components/GiftBox";
import FinalScene from "@/components/FinalScene";
import SecretPage from "@/components/SecretPage";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  // Section Refs for smooth scrolling
  const heroRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const roseRef = useRef<HTMLDivElement>(null);
  const starryRef = useRef<HTMLDivElement>(null);
  const cakeRef = useRef<HTMLDivElement>(null);
  const giftRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);

  const sections = [
    { name: "Home", ref: heroRef },
    { name: "Love Letter", ref: letterRef },
    { name: "Why I Love You", ref: whyRef },
    { name: "Rose Garden", ref: roseRef },
    { name: "Starry Night", ref: starryRef },
    { name: "Wish Cake", ref: cakeRef },
    { name: "Surprise Gift", ref: giftRef },
    { name: "Forever Yours", ref: finalRef }
  ];

  const handleScrollTo = (ref: React.RefObject<HTMLDivElement | null>, index: number) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setActiveSection(index);
    }
  };

  const handleTriggerEasterEgg = () => {
    setShowEasterEgg(true);
  };

  return (
    <main className="relative min-h-screen bg-[#0f0718]">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loading" exit={{ opacity: 0 }} transition={{ duration: 1 }}>
            <LoadingScreen onComplete={() => setLoading(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            {/* Global utilities */}
            <BackgroundMusic />
            <HeartCursor />

            {/* Vertical Scroll Nav Dots (Desktop only) */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[999] hidden md:flex flex-col gap-4 p-3 rounded-full glassmorphism">
              {sections.map((sec, idx) => (
                <button
                  key={sec.name}
                  onClick={() => handleScrollTo(sec.ref, idx)}
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 relative group cursor-pointer ${activeSection === idx
                    ? "bg-romantic-pink scale-125 shadow-[0_0_8px_rgba(236,72,153,0.8)]"
                    : "bg-white/20 hover:bg-white/60"
                    }`}
                  title={sec.name}
                >
                  {/* Tooltip */}
                  <span className="absolute right-8 top-1/2 -translate-y-1/2 bg-[#120624]/90 border border-pink-500/30 text-[10px] text-pink-100 uppercase tracking-widest px-2.5 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                    {sec.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Birthday Sections */}
            <div ref={heroRef} id="home">
              <HeroSection onNext={() => handleScrollTo(letterRef, 1)} />
            </div>

            <div ref={letterRef} id="letter">
              <LoveLetter />
            </div>

            <div ref={whyRef} id="why">
              <WhyILoveYou />
            </div>

            <div ref={roseRef} id="roses">
              <RoseGarden />
            </div>

            <div ref={starryRef} id="stars">
              <StarryNight />
            </div>

            <div ref={cakeRef} id="cake">
              <BirthdayCake />
            </div>

            <div ref={giftRef} id="gift">
              <GiftBox />
            </div>

            <div ref={finalRef} id="final">
              <FinalScene onTriggerEasterEgg={handleTriggerEasterEgg} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Easter Egg screen */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[99999]"
          >
            <SecretPage onClose={() => setShowEasterEgg(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
