/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Quote, ArrowDown } from "lucide-react";

export default function HeroSection() {
  // Define coordinate points for our decorative yellow circles to match the video exactly
  const circles = [
    { size: "w-20 h-20", top: "12%", left: "45%", delay: 0.1, duration: 8 },
    { size: "w-32 h-32", top: "35%", left: "30%", delay: 0.3, duration: 10 },
    { size: "w-44 h-44", top: "55%", left: "15%", delay: 0.5, duration: 12 },
    { size: "w-24 h-24", top: "18%", left: "75%", delay: 0.2, duration: 7 },
    { size: "w-40 h-44", top: "62%", left: "60%", delay: 0.4, duration: 9 },
    { size: "w-28 h-28", top: "45%", left: "85%", delay: 0.6, duration: 11 },
    { size: "w-16 h-16", top: "78%", left: "38%", delay: 0.7, duration: 8 },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#F8FAFC] overflow-hidden flex flex-col justify-center pt-24 pb-16"
    >
      {/* Background Pop-Art Dots Pattern with float animation */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        {circles.map((c, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full bg-brand-yellow/85 shadow-[0_0_30px_rgba(255,229,0,0.2)] ${c.size}`}
            style={{ top: c.top, left: c.left }}
            animate={{
              y: [0, -15, 15, 0],
              x: [0, 10, -10, 0],
            }}
            transition={{
              duration: c.duration,
              repeat: Infinity,
              delay: c.delay,
              ease: "easeInOut",
            }}
          />
        ))}
        {/* Fine Noise grain filter simulation */}
        <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
        {/* Left Pop Art model presentation (blue blazer + turquoise glasses + luxury champagne bottle) */}
        <div className="lg:col-span-5 flex justify-center order-2 lg:order-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full max-w-[380px] aspect-[4/5] sm:aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-brand-yellow shadow-xl group interactive-hover"
          >
            {/* Pop-art colorful background inside frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 via-pink-500 to-yellow-300 opacity-90 mix-blend-multiply" />
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000"
              alt="CelebrateFX Pop Art Model"
              className="object-cover w-full h-full relative z-10 grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            {/* Bottom floating tag */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 border border-slate-200 rounded-xl z-20 shadow-sm">
              <div className="text-[10px] font-mono tracking-widest text-brand-yellow uppercase font-bold">
                Est. 2024
              </div>
              <div className="text-xs font-display font-bold text-slate-900 uppercase tracking-wider mt-0.5">
                Pop-Art Creative Agency
              </div>
            </div>
          </motion.div>

          {/* Yellow Polka Dot inside card element */}
          <motion.div
            className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-brand-yellow/90 z-20 shadow-lg hidden sm:block"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Right content block (CELEBRATE FX big headings, Quote box) */}
        <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2 text-left">
          {/* Main Huge Display Title */}
          <div className="relative mb-6 sm:mb-8">
            <motion.h1
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-display font-black text-slate-900 leading-none tracking-tight select-none uppercase font-extrabold"
              style={{ fontSize: "clamp(3.5rem, 8.5vw, 9.5rem)" }}
            >
              CELEBRATE
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-display font-black text-brand-yellow leading-none tracking-tight select-none uppercase font-extrabold flex items-center gap-4"
              style={{ fontSize: "clamp(3.5rem, 8.5vw, 9.5rem)" }}
            >
              FX
              <span className="inline-block w-4 h-4 sm:w-8 sm:h-8 rounded-full bg-brand-yellow animate-ping" />
            </motion.h1>
          </div>

          {/* Quote Section & Best Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="border-l-4 border-brand-yellow pl-6 py-2 mb-8 max-w-xl"
          >
            <Quote size={28} className="text-brand-yellow mb-3 rotate-180" />
            <p className="text-slate-700 text-lg sm:text-xl font-sans leading-relaxed tracking-wide italic">
              Driving Brands with Strategic, Creative & Best Digital Marketing Excellence.
            </p>
          </motion.div>

          {/* Location & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center gap-6 sm:gap-10"
          >
            <div>
              <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                Current Location
              </div>
              <div className="text-sm font-display font-bold text-slate-950 uppercase mt-0.5 tracking-wider">
                Manama, Bahrain
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#services"
                className="font-mono text-xs uppercase tracking-widest text-white bg-brand-yellow border border-brand-yellow px-5 py-3 hover:bg-brand-yellow/80 hover:scale-105 active:scale-95 duration-300 transition-all font-bold shadow-sm rounded-lg"
              >
                OUR WORK
              </a>
              <a
                href="#contact"
                className="font-mono text-xs uppercase tracking-widest text-slate-700 border border-slate-300 hover:border-slate-800 px-5 py-3 hover:scale-105 active:scale-95 duration-300 transition-all rounded-lg"
              >
                CONTACT US
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-15">
        <span className="font-mono text-[9px] uppercase tracking-widest text-slate-500 mb-2">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-brand-yellow"
        >
          <ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
}
