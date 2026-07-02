/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Linkedin, MessageCircle, Instagram, Music, Facebook, Youtube } from "lucide-react";
import { MENU_ITEMS, SOCIAL_LINKS } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface OffcanvasDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const INSTAGRAM_MOCKS = [
  "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=250",
];

export default function OffcanvasDrawer({ isOpen, onClose }: OffcanvasDrawerProps) {
  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "linkedin":
        return <Linkedin size={18} />;
      case "messagecircle":
        return <MessageCircle size={18} />;
      case "instagram":
        return <Instagram size={18} />;
      case "music":
        return <Music size={18} />;
      case "facebook":
        return <Facebook size={18} />;
      case "youtube":
        return <Youtube size={18} />;
      default:
        return <Instagram size={18} />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0b0b0b] z-40"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white border-l border-slate-200 shadow-2xl z-50 overflow-y-auto"
          >
            {/* Drawer Body wrapper */}
            <div className="p-8 sm:p-12 relative flex flex-col h-full justify-between">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-8 right-8 text-slate-800 hover:text-brand-yellow transition-colors cursor-pointer w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 hover:scale-105 active:scale-95 duration-200 shadow-sm"
              >
                <X size={20} />
              </button>

              {/* Brand Top block */}
              <div className="mt-8">
                {/* Brand Logo */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 border border-brand-yellow flex items-center justify-center text-brand-yellow font-display font-bold text-lg">
                    C
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-900 text-base leading-none tracking-wider">
                      CelebrateFX
                    </div>
                    <div className="text-[9px] text-slate-500 font-mono tracking-widest mt-1">
                      WE CREATE YOU CELEBRATE
                    </div>
                  </div>
                </div>

                {/* Subtext description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-10 font-sans">
                  Create live segments and target the right people for messages based on their behaviors. Partner with us for creative excellence and results.
                </p>

                {/* Quick Menu Links */}
                <nav className="mb-12">
                  <ul className="flex flex-col gap-4">
                    {MENU_ITEMS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={onClose}
                          className="font-display font-bold text-xl text-slate-600 hover:text-brand-yellow hover:pl-2 transition-all duration-300 tracking-widest block uppercase"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Instagram Mock Grid */}
                <div className="mb-12">
                  <p className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-4 font-bold">
                    GALLERY
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {INSTAGRAM_MOCKS.map((src, index) => (
                      <a
                        key={index}
                        href="https://www.instagram.com/celebratefx_bh/"
                        target="_blank"
                        rel="noreferrer"
                        className="relative group aspect-square rounded-xl overflow-hidden block border border-slate-200 shadow-sm"
                      >
                        <img
                          src={src}
                          alt={`Instagram Gallery ${index}`}
                          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                          <Instagram size={18} className="text-white scale-75 group-hover:scale-100 transition-all duration-300" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social links block at the bottom */}
              <div className="pt-6 border-t border-slate-200">
                <p className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-4 font-bold">
                  FOLLOW
                </p>
                <div className="flex flex-wrap gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      title={social.platform}
                      className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-brand-yellow text-slate-500 hover:text-brand-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-sm"
                    >
                      {getSocialIcon(social.iconName)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
