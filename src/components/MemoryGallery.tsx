"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight, X, Heart, Eye } from "lucide-react";
import { config, MemoryItem } from "@/config";
import Image from "next/image";

export default function MemoryGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const memories = config.memories;

  const openLightbox = (photo: MemoryItem, index: number) => {
    setSelectedPhoto(photo);
    setActiveIndex(index);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = (activeIndex - 1 + memories.length) % memories.length;
    setSelectedPhoto(memories[newIndex]);
    setActiveIndex(newIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = (activeIndex + 1) % memories.length;
    setSelectedPhoto(memories[newIndex]);
    setActiveIndex(newIndex);
  };

  // Generate slightly different rotations for Scrapbook effect
  const getRotation = (id: number) => {
    const rotations = [-3, 2, -1, 3, -2, 1];
    return rotations[id % rotations.length];
  };

  return (
    <section className="relative min-h-screen bg-[#0f0718] py-24 px-6 overflow-hidden select-none">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(236,72,153,0.05),transparent_50%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="z-10 text-center max-w-2xl mx-auto mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 mb-4"
        >
          Our Beautiful Journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-pink-300/80 text-sm md:text-base font-sans tracking-wide max-w-md mx-auto"
        >
          A look back at some of the sweet, unforgettable moments we have shared together.
        </motion.p>
      </div>

      {/* Polaroid Scrapbook Grid */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 px-4">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            style={{ rotate: `${getRotation(memory.id)}deg` }}
            whileHover={{ 
              scale: 1.05, 
              rotate: 0, 
              zIndex: 30,
              filter: "drop-shadow(0 20px 25px rgba(0, 0, 0, 0.4))"
            }}
            onClick={() => openLightbox(memory, index)}
            className="bg-[#f9f7f1] p-4 pb-6 rounded-sm shadow-xl shadow-black/30 cursor-pointer border border-[#ebdcb9]/40 relative group transition-all duration-300"
          >
            {/* Washi Tape Graphic */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-amber-200/30 backdrop-blur-[2px] border-x border-dashed border-amber-300/40 rotate-1 shadow-sm select-none" />

            {/* Photo Container */}
            <div className="relative aspect-square w-full bg-[#181120] overflow-hidden rounded-xs border border-[#ebdcb9]/60">
              <img
                src={memory.url}
                alt={memory.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/40">
                  <Eye className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Polaroid Label Area */}
            <div className="mt-4 text-center">
              <span className="flex items-center justify-center gap-1.5 text-xs text-[#b45309] font-sans font-medium uppercase tracking-wider mb-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {memory.date}
              </span>
              <p className="font-handwritten text-[#3f2214] text-xl md:text-2xl leading-tight px-1 overflow-hidden text-ellipsis whitespace-nowrap">
                {memory.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/10"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#f9f7f1] p-5 pb-8 rounded-md max-w-2xl w-full border border-[#ebdcb9]/40 shadow-2xl relative"
            >
              {/* Tape graphic inside lightbox */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-7 bg-amber-200/40 border-x border-dashed border-amber-300/40 rotate-[-1deg]" />

              <div className="relative aspect-video w-full bg-black/10 overflow-hidden rounded-xs border border-[#ebdcb9]">
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-5 text-center px-4">
                <span className="flex items-center justify-center gap-1.5 text-xs text-[#b45309] font-sans font-medium uppercase tracking-wider mb-2">
                  <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
                  {selectedPhoto.date}
                </span>
                <p className="font-handwritten text-[#3f2214] text-2xl md:text-3xl leading-snug">
                  {selectedPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
