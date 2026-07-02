/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, X, ArrowUpRight, Sparkles } from "lucide-react";

export default function AboutSection() {
  const [isModalOpen, setIsOpen] = useState(false);

  return (
    <>
      <section
        id="about"
        className="relative bg-white py-24 sm:py-32 overflow-hidden border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left Block (Agency Info) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-2 mb-4"
            >
              <Sparkles size={16} className="text-brand-yellow animate-spin" />
              <span className="font-mono text-xs uppercase tracking-widest text-brand-yellow font-bold">
                WHO WE ARE
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-semibold text-slate-900 leading-tight tracking-tight mb-6"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
            >
              Bahrain's Leading Creative Agency for Innovative Marketing & Branding Solutions
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 font-sans"
            >
              We are Bahrain's go-to agency for digital marketing, branding, and performance marketing. From social media to Google Ads and CGI production, we deliver innovative solutions that drive growth and success. Partner with us for creative excellence and results.
            </motion.p>

            {/* Know More CTA Link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-6"
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-2 font-display font-bold text-sm tracking-widest uppercase text-slate-900 hover:text-brand-yellow transition-all duration-300"
              >
                KNOW MORE
                <span className="p-2 bg-slate-50 group-hover:bg-brand-yellow group-hover:text-white rounded-full border border-slate-200 group-hover:border-brand-yellow transition-all duration-300">
                  <ArrowUpRight size={16} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-slate-900 group-hover:text-white" />
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right Block (Rotating badge watch video & Cyber Neon Cube display) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-[360px] aspect-square rounded-[2rem] overflow-hidden border border-slate-200 shadow-lg group interactive-hover"
            >
              {/* Glowing Ambient Background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_70%)]" />
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000"
                alt="Glowing cyber cube"
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Rotating Watch Video trigger badge button overlapping */}
            <div className="absolute -top-10 right-2 sm:right-6 z-20">
              <button
                onClick={() => setIsOpen(true)}
                className="relative w-28 h-28 flex items-center justify-center cursor-pointer group active:scale-95 duration-200"
              >
                {/* Rotating SVG text path */}
                <motion.svg
                  viewBox="0 0 100 100"
                  className="absolute w-full h-full"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                >
                  <path
                    id="circlePath"
                    d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    fill="none"
                  />
                  <text className="font-mono text-[7.5px] uppercase font-bold tracking-[2px] fill-slate-500 group-hover:fill-brand-yellow transition-colors">
                    <textPath href="#circlePath">
                      • watch video • watch video • watch video
                    </textPath>
                  </text>
                </motion.svg>

                {/* Central Play Button */}
                <div className="w-12 h-12 bg-brand-yellow text-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play size={16} fill="white" className="text-white" />
                </div>
              </button>
            </div>

            {/* Glowing Star icon background accent */}
            <div className="absolute -bottom-8 -right-8 opacity-15 z-0 pointer-events-none animate-pulse">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" className="text-brand-yellow">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" fill="currentColor" />
              </svg>
            </div>
          </div>

        </div>
      </section>

      {/* Video Popup Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-brand-yellow transition-colors cursor-pointer p-2 bg-zinc-900 border border-zinc-800 rounded-full"
            >
              <X size={20} />
            </button>
            
            {/* Embed Iframe */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="w-full max-w-4xl aspect-video rounded-xl overflow-hidden border border-zinc-800 shadow-2xl bg-[#1c1d20]"
            >
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/Whq9CgukZO0?autoplay=1"
                title="CelebrateFX Video Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
