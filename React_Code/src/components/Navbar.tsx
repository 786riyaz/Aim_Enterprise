/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { MENU_ITEMS } from "../data";
import OffcanvasDrawer from "./OffcanvasDrawer";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md py-4 border-b border-slate-200 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
          {/* Logo Brand Layout */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 border border-brand-yellow flex items-center justify-center text-brand-yellow font-display font-bold text-lg group-hover:bg-brand-yellow group-hover:text-white transition-all duration-300">
              C
            </div>
            <div>
              <div className="font-display font-bold text-slate-900 text-base leading-none tracking-wider group-hover:text-brand-yellow transition-all duration-300">
                CelebrateFX
              </div>
              <div className="text-[9px] text-slate-500 font-mono tracking-widest mt-1">
                WE CREATE YOU CELEBRATE
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {MENU_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="font-display font-bold text-sm text-slate-600 hover:text-brand-yellow transition-colors tracking-widest uppercase relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-yellow hover:after:w-full after:transition-all after:duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Hamburger Icon Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsOpen(true)}
              className="text-slate-800 hover:text-brand-yellow hover:scale-105 active:scale-95 transition-all cursor-pointer w-10 h-10 flex items-center justify-center rounded-full bg-white border border-slate-200 hover:border-brand-yellow duration-300"
              aria-label="Open offcanvas menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Offcanvas panel */}
      <OffcanvasDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
