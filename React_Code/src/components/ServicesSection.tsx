/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_ITEMS } from "../data";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#F8FAFC] py-24 sm:py-32 overflow-hidden border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Services Top Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="text-left max-w-2xl">
            <div className="font-mono text-xs uppercase tracking-widest text-brand-yellow font-bold mb-4">
              WHAT WE EXCEL AT
            </div>
            
            {/* Title with rotating indigo/purple star */}
            <h2
              className="font-display font-black text-slate-900 leading-none tracking-tight select-none uppercase font-extrabold flex flex-wrap items-center gap-x-4 gap-y-2"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              <span>OUR</span>
              <span className="text-brand-yellow">BEST</span>
              <span className="inline-flex items-center justify-center">
                <motion.svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-brand-yellow w-12 h-12 md:w-16 md:h-16"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                >
                  <path
                    d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z"
                    fill="currentColor"
                  />
                </motion.svg>
              </span>
              <span>SERVICES</span>
            </h2>
          </div>

          <div className="text-left md:text-right md:max-w-xs">
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-sans">
              Working as Bahrain's top rated creative digital marketing and advertising powerhouse.
            </p>
          </div>
        </div>

        {/* Dynamic Bento Grid of Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_ITEMS.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group interactive-hover h-full min-h-[380px]"
            >
              {/* Card Header Tagline & Mini status dot */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="font-mono text-[9px] text-brand-yellow uppercase tracking-widest font-bold">
                  {service.tagline}
                </span>
                <div className="w-2.5 h-2.5 rounded-full bg-brand-yellow/80" />
              </div>

              {/* Main content block */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="font-display font-bold text-slate-400 text-2xl mb-2">
                    {service.number}
                  </div>
                  <h3 className="font-display font-extrabold text-slate-900 text-xl tracking-tight uppercase leading-snug mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm font-sans leading-relaxed">
                    {service.paragraph}
                  </p>
                </div>

                {/* Decorative Bento Illustration Placeholder on hover */}
                <div className="mt-6 rounded-2xl overflow-hidden aspect-[16/9] border border-slate-100 relative group-hover:border-brand-yellow/30 transition-all duration-300">
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 duration-700 transition-all"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Background gradient decorative element */}
              <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-brand-yellow/5 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-yellow/10 transition-colors" />
            </motion.div>
          ))}
        </div>

        {/* View More bottom link button block */}
        <div className="flex justify-center mt-16">
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white border border-slate-200 hover:border-brand-yellow text-slate-900 hover:text-brand-yellow font-display font-bold tracking-widest text-sm uppercase transition-all duration-300 rounded-2xl shadow-sm hover:shadow-md"
          >
            VIEW ALL WORK
            <ArrowUpRight size={18} className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
