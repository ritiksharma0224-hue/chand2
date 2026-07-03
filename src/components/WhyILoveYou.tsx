"use client";

import { motion } from "framer-motion";
import { Smile, Eye, Heart, Music, Sparkles, Activity, LucideIcon } from "lucide-react";
import { config } from "@/config";

// Map string icon names to Lucide Icon Components
const iconMap: Record<string, LucideIcon> = {
  Smile,
  Eye,
  Heart,
  Music,
  Sparkles,
  Activity,
};

export default function WhyILoveYou() {
  const reasons = config.loveReasons;

  return (
    <section className="relative min-h-screen bg-[#0d0716] py-24 px-6 overflow-hidden select-none">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(139,92,246,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.05),transparent_50%)]" />
      <div className="absolute -left-10 top-1/3 w-80 h-80 rounded-full bg-pink-500/5 blur-[120px] pointer-events-none" />

      <div className="z-10 text-center max-w-2xl mx-auto mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-4"
        >
          Why I Love You
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-pink-300/80 text-sm md:text-base font-sans tracking-wide max-w-md mx-auto"
        >
          Just a few of the infinite reasons why you are the best thing that ever happened to me.
        </motion.p>
      </div>

      {/* 3D Flip Card Grid */}
      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
        {reasons.map((reason, index) => {
          const IconComponent = iconMap[reason.icon] || Heart;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="h-[280px] w-full perspective-[1000px] group cursor-pointer"
            >
              {/* Outer Card Wrapper that flips */}
              <div className="relative w-full h-full duration-700 preserve-3d group-hover:rotate-y-180">
                {/* Front Side */}
                <div className="absolute inset-0 w-full h-full rounded-2xl glassmorphism p-6 flex flex-col items-center justify-center text-center backface-hidden border border-white/10 group-hover:border-pink-500/30 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center text-romantic-pink mb-5 border border-pink-500/20 group-hover:bg-romantic-pink group-hover:text-white transition-all duration-500 shadow-[0_0_15px_rgba(236,72,153,0.15)] group-hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]">
                    <IconComponent className="w-7 h-7 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-serif text-pink-100 mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-pink-300/60 font-sans mt-4 group-hover:text-pink-300/80 transition-colors">
                    Hover to reveal ❤️
                  </p>
                </div>

                {/* Back Side (Flipped) */}
                <div className="absolute inset-0 w-full h-full rounded-2xl rotate-y-180 backface-hidden bg-gradient-to-br from-purple-950/90 to-pink-950/90 border-2 border-pink-500/40 p-6 flex flex-col items-center justify-center text-center shadow-2xl">
                  {/* Subtle inner gold frame */}
                  <div className="absolute inset-3 border border-romantic-gold/20 rounded-xl pointer-events-none" />

                  <Heart className="w-8 h-8 text-romantic-pink fill-romantic-pink/20 mb-4 animate-beat" />
                  <h4 className="text-lg font-serif text-pink-200 mb-3 font-semibold">
                    {reason.title}
                  </h4>
                  <p className="text-sm text-pink-100/90 leading-relaxed font-sans px-2">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
