/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Play, Sparkles } from "lucide-react";
import { REEL_ITEMS } from "../data";

export default function SilentSparksSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Play/Pause individual video element on hover
  const handleMouseEnter = (index: number, videoElement: HTMLVideoElement | null) => {
    if (videoElement) {
      videoElement.play().catch(() => {});
    }
    setActiveSlide(index);
  };

  const handleMouseLeave = (videoElement: HTMLVideoElement | null) => {
    if (videoElement) {
      videoElement.pause();
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const scrollRatio = scrollLeft / (scrollWidth - clientWidth);
      const computedIndex = Math.min(
        Math.round(scrollRatio * (REEL_ITEMS.length - 1)),
        REEL_ITEMS.length - 1
      );
      if (!isNaN(computedIndex)) {
        setActiveSlide(computedIndex);
      }
    }
  };

  return (
    <section
      id="portfolio"
      className="bg-[#F8FAFC] py-24 sm:py-32 overflow-hidden border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-16">
        {/* Top Titles */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="text-left max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <Sparkles size={16} className="text-brand-yellow animate-bounce" />
              <span className="font-mono text-xs uppercase tracking-widest text-brand-yellow font-bold">
                OUR SHOWREEL
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display font-black text-slate-900 leading-none tracking-tight select-none uppercase font-extrabold flex flex-wrap items-center gap-x-4 gap-y-2"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              <span>SILENT CREATIVE</span>
              <span className="inline-flex items-center">
                <img
                  src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=150"
                  alt="brand-logo-spark"
                  className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-brand-yellow spin-slow"
                />
              </span>
              <span className="text-brand-yellow">SPARKS</span>
            </motion.h2>
          </div>

          <div className="text-left md:text-right md:max-w-sm">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans"
            >
              Driven by innovation and sustainability, we deliver digital solutions that elevate brands and optimize performance.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Reels List Container */}
      <div className="relative pl-6 sm:pl-12 md:pl-24 lg:pl-[12%] pr-6">
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-8 pr-12 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {REEL_ITEMS.map((reel, index) => {
            let videoRef: HTMLVideoElement | null = null;
            return (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => handleMouseEnter(index, videoRef)}
                onMouseLeave={() => handleMouseLeave(videoRef)}
                className="flex-shrink-0 w-[280px] sm:w-[320px] aspect-[9/16] rounded-2xl overflow-hidden border border-slate-200 relative group snap-start bg-white shadow-lg interactive-hover"
              >
                {/* Looping video played on hover */}
                <video
                  ref={(el) => {
                    videoRef = el;
                  }}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="object-cover w-full h-full absolute inset-0 z-0 opacity-70 group-hover:opacity-100 group-hover:scale-105 duration-700 transition-all"
                  poster={reel.thumbnailUrl}
                >
                  <source src={reel.videoUrl} type="video/mp4" />
                </video>

                {/* Star Overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />

                {/* Static indicator for click-to-play info */}
                <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/20 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                  <Play size={12} className="text-brand-yellow fill-brand-yellow" />
                </div>

                {/* Reel Info */}
                <div className="absolute bottom-6 left-6 right-6 z-20 text-left">
                  <div className="text-[10px] font-mono tracking-widest text-brand-yellow uppercase mb-1 font-bold">
                    CGI MOVIE / LOOP 0{index + 1}
                  </div>
                  <h4 className="font-display font-bold text-white text-lg tracking-wider group-hover:text-brand-yellow transition-colors duration-300">
                    {reel.title}
                  </h4>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Slide Custom scrollbar timeline indicator */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mt-12 flex items-center justify-between">
        <div className="flex items-center gap-4 w-full justify-center">
          <span className="font-mono text-xs text-slate-500">01</span>
          
          {/* Timeline Track */}
          <div className="relative w-48 h-[2px] bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="absolute h-full bg-brand-yellow rounded-full"
              style={{
                width: `${100 / REEL_ITEMS.length}%`,
                left: `${(activeSlide / REEL_ITEMS.length) * 100}%`,
              }}
              transition={{ type: "spring", damping: 20, stiffness: 200 }}
            />
          </div>

          <span className="font-mono text-xs text-slate-500">06</span>
        </div>
      </div>
    </section>
  );
}
