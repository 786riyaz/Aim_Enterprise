/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function VideoBanner() {
  return (
    <section className="relative w-full aspect-[16/10] sm:aspect-video md:h-[450px] overflow-hidden flex items-center justify-center bg-black">
      {/* Autoplay looping video matching the video's swirling fluid paint visual style */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-60 z-0 scale-105"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-liquid-paint-mixing-underwater-42994-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Solid/Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/90 via-transparent to-[#F8FAFC]/90 z-10" />

      {/* Content overlay */}
      <div className="relative z-20 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs text-brand-yellow uppercase tracking-[0.3em] mb-4 font-bold"
        >
          EXPERIENCE CREATIVE FLUIDITY
        </motion.p>
        
        <motion.h3
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-display font-black text-white uppercase font-extrabold select-none mb-2"
          style={{ fontSize: "clamp(2rem, 6vw, 6.5rem)", lineHeight: 0.9 }}
        >
          CELEBRATE
        </motion.h3>

        <motion.h3
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display font-black text-brand-yellow uppercase font-extrabold select-none"
          style={{ fontSize: "clamp(2rem, 6vw, 6.5rem)", lineHeight: 0.9 }}
        >
          GROWTH
        </motion.h3>
      </div>
    </section>
  );
}
