import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import videoSrc from "./assets/HeroSection_video.mp4";

export default function HeroSection({ hasEntered: parentHasEntered, onEnter }) {
  const [localHasEntered, setLocalHasEntered] = useState(false);
  const hasEntered = parentHasEntered !== undefined ? parentHasEntered : localHasEntered;
  const [videoLoading, setVideoLoading] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    // Pre-buffer video for faster playback
    const video = videoRef.current;
    if (video) {
      const handleCanPlay = () => {
        setVideoLoading(false);
      };
      
      video.addEventListener("canplay", handleCanPlay);
      return () => video.removeEventListener("canplay", handleCanPlay);
    }
  }, []);

  const handleEnter = () => {
    if (parentHasEntered !== undefined) {
      if (onEnter) onEnter();
    } else {
      setLocalHasEntered(true);
    }
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Playback failed or was interrupted:", err);
      });
    }
  };

  return (
    <div className="relative w-full h-full bg-[#1A0B10] overflow-hidden">
      {/* ══ VIDEO ELEMENT ══ */}
      <video
        ref={videoRef}
        src={videoSrc}
        className="w-full h-full"
        style={{ objectFit: "fill" }}
        playsInline
        muted
        preload="metadata"
        onLoadedMetadata={(e) => {
          const video = e.target;
          video.preload = "auto";
        }}
      />

      {/* ══ TAP TO ENTER OVERLAY ══ */}
      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1.0, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/20 cursor-pointer"
            onClick={handleEnter}
          >
            {/* Loading Indicator */}
            {videoLoading && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-[#1A0B10]/80 z-50"
                exit={{ opacity: 0 }}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 border-4 border-[#D4AF37]/30 border-t-[#FFF8DC] rounded-full animate-spin shadow-[0_0_15px_rgba(212,175,55,0.4)]" />
                  <span className="text-sm font-cinzel text-[#FFF8DC] tracking-widest animate-pulse">LOADING</span>
                </div>
              </motion.div>
            )}

            {/* Centered Button & Text - Shifted down to frame inside the archway */}
            <div className="relative flex flex-col items-center gap-8 z-10 translate-y-[15vh]">
              
              {/* Pulsating Rings - Switched to elegant champagne/gold */}
              <div className="relative flex items-center justify-center w-28 h-28">
                {/* Ring 1 - Outermost */}
                <motion.div
                  className="absolute rounded-full border border-[#D4AF37]/20 pointer-events-none"
                  style={{
                    width: "100%",
                    height: "100%",
                    boxShadow: "0 0 25px rgba(212,175,55,0.15)",
                  }}
                  animate={{ scale: [1, 2.0, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                />
                {/* Ring 2 - Middle */}
                <motion.div
                  className="absolute rounded-full border border-[#FFF8DC]/30 pointer-events-none"
                  style={{
                    width: "80%",
                    height: "80%",
                    boxShadow: "0 0 20px rgba(255,248,220,0.2)",
                  }}
                  animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", delay: 0.5 }}
                />
                {/* Ring 3 - Innermost */}
                <motion.div
                  className="absolute rounded-full border border-[#D4AF37]/40 pointer-events-none"
                  style={{
                    width: "60%",
                    height: "60%",
                    boxShadow: "0 0 15px rgba(212,175,55,0.3)",
                  }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ repeat: Infinity, duration: 2.0, ease: "easeInOut", delay: 1.0 }}
                />
                
                {/* Central Play Button - Ethereal Frosted Glass */}
                <motion.div
                  className="w-18 h-18 rounded-full flex items-center justify-center border border-white/40 z-10 backdrop-blur-md"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.05) 100%)",
                    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2), inset 0 0 15px rgba(255,255,255,0.4), 0 0 20px rgba(212,175,55,0.3)",
                  }}
                  whileHover={{ scale: 1.08, boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255,255,255,0.6), 0 0 30px rgba(212,175,55,0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Minimalist 4-point Sparkle Icon - Gold/White */}
                  <svg
                    className="w-8 h-8 text-[#FFF8DC] fill-current filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2c0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10 0-5.523-4.477-10-10-10 5.523 0 10-4.477 10-10z" />
                  </svg>
                </motion.div>
              </div>

              {/* Upgraded Tap to Open Shimmer Text - Champagne Gold */}
              <div className="flex flex-col items-center gap-2 text-center px-6 mt-2">
                <style>{`
                  @keyframes shimmerTextGold {
                    0% { background-position: -200% center; }
                    100% { background-position: 200% center; }
                  }
                  .shimmer-invitation-text-gold {
                    background: linear-gradient(90deg, #D4AF37 0%, #FFF8DC 25%, #FFFFFF 50%, #FFF8DC 75%, #D4AF37 100%);
                    background-size: 200% auto;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: shimmerTextGold 4s linear infinite;
                    text-shadow: 0 4px 15px rgba(0,0,0,0.3);
                  }
                `}</style>
                <motion.span
                  className="shimmer-invitation-text-gold font-cinzel text-lg font-medium tracking-[0.35em] block"
                  style={{
                    fontSize: "1.1rem",
                    letterSpacing: "0.35em",
                  }}
                  animate={{ scale: [0.98, 1.02, 0.98] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                >
                  TAP TO OPEN
                </motion.span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}