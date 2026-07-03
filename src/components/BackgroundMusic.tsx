"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause, Music } from "lucide-react";
import { config } from "@/config";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  useEffect(() => {
    // Create audio element
    const audio = new Audio(config.musicUrl);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Handle user interaction to start audio (autoplay workaround)
    const startAudioOnInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            removeInteractionListeners();
          })
          .catch((err) => {
            console.log("Autoplay blocked by browser. Waiting for interaction.", err);
          });
      }
    };

    const removeInteractionListeners = () => {
      document.removeEventListener("click", startAudioOnInteraction);
      document.removeEventListener("keydown", startAudioOnInteraction);
      document.removeEventListener("touchstart", startAudioOnInteraction);
      document.removeEventListener("scroll", startAudioOnInteraction);
    };

    // Attach listeners
    document.addEventListener("click", startAudioOnInteraction);
    document.addEventListener("keydown", startAudioOnInteraction);
    document.addEventListener("touchstart", startAudioOnInteraction);
    document.addEventListener("scroll", startAudioOnInteraction);

    return () => {
      removeInteractionListeners();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => console.error("Error playing audio:", err));
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div 
      className="fixed top-6 right-6 z-[9999] flex items-center gap-3 p-2 rounded-full glassmorphism transition-all duration-300 hover:scale-105"
      onMouseEnter={() => setShowVolumeSlider(true)}
      onMouseLeave={() => setShowVolumeSlider(false)}
    >
      <div 
        onClick={togglePlay}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-romantic-pink text-white cursor-pointer hover:bg-pink-600 transition-colors shadow-lg shadow-pink-500/20"
      >
        {isPlaying ? (
          <div className="relative">
            <Pause className="w-5 h-5 animate-pulse" />
            <Music className="absolute -top-1 -right-1 w-3 h-3 text-romantic-gold animate-bounce" />
          </div>
        ) : (
          <Play className="w-5 h-5 ml-0.5" />
        )}
      </div>

      <div 
        onClick={toggleMute}
        className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 text-white cursor-pointer transition-colors"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="w-5 h-5 text-gray-400" />
        ) : (
          <Volume2 className="w-5 h-5 text-romantic-pink" />
        )}
      </div>

      <div 
        className={`flex items-center transition-all duration-300 overflow-hidden ${
          showVolumeSlider ? "w-20 pr-3 opacity-100" : "w-0 opacity-0"
        }`}
      >
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          className="w-full accent-romantic-pink h-1 rounded-full cursor-pointer bg-white/20"
        />
      </div>
    </div>
  );
}
