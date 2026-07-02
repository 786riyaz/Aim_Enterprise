/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Linkedin, MessageCircle, Instagram, Music, Facebook, Youtube, FileDown, Phone, MapPin } from "lucide-react";
import { SOCIAL_LINKS } from "../data";

export default function FooterSection() {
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
    <footer
      id="contact"
      className="bg-[#F8FAFC] border-t border-slate-200 pt-20 pb-10 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-slate-200">
          
          {/* Logo & Corporate Philosophy */}
          <div className="lg:col-span-5 text-left">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 border border-brand-yellow flex items-center justify-center text-brand-yellow font-display font-black text-xl">
                C
              </div>
              <div>
                <h3 className="font-display font-black text-slate-900 text-lg leading-none tracking-wider">
                  CelebrateFX
                </h3>
                <p className="text-[9px] text-slate-500 font-mono tracking-widest mt-1">
                  WE CREATE YOU CELEBRATE
                </p>
              </div>
            </div>
            
            <p className="text-slate-600 text-sm leading-relaxed mb-8 max-w-sm font-sans">
              Based in Bahrain, we fuel ambitious businesses with full-funnel digital capabilities, pop-art photography, and state-of-the-art CGI loops.
            </p>

            {/* Profile PDF Download Button */}
            <a
              href="https://www.celebratefx.com/assets/Celebrate_FX%20Company%20Profile%202025%20.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-brand-yellow hover:bg-brand-yellow hover:text-white duration-300 transition-all rounded-lg font-mono text-[11px] uppercase tracking-wider font-semibold shadow-sm"
            >
              <FileDown size={14} />
              DOWNLOAD COMPANY PROFILE (PDF)
            </a>
          </div>

          {/* Quick Links & Corporate Contacts */}
          <div className="lg:col-span-4 text-left">
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-6 font-bold">
              CONTACT INFO
            </h4>
            <ul className="flex flex-col gap-4 font-sans text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-yellow flex-shrink-0 mt-1" />
                <span>Kingdom of Bahrain, Manama Office Tower</span>
              </li>
              <li className="flex items-center gap-3 hover:text-brand-yellow duration-300">
                <Phone size={16} className="text-brand-yellow flex-shrink-0" />
                <a href="tel:+97337117102">+973 3711 7102</a>
              </li>
              <li className="flex items-center gap-3 hover:text-brand-yellow duration-300">
                <Phone size={16} className="text-brand-yellow flex-shrink-0" />
                <a href="tel:+97336871234">+973 3687 1234</a>
              </li>
              <li className="flex items-center gap-3 hover:text-brand-yellow duration-300">
                <Phone size={16} className="text-brand-yellow flex-shrink-0" />
                <a href="tel:+97337235332">+973 3723 5332</a>
              </li>
            </ul>
          </div>

          {/* Connect & Follow Links */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-6 font-bold">
              CONNECT WITH US
            </h4>
            <p className="text-slate-600 text-xs mb-4">
              Get in touch via our live social segments for instant consultation.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  title={social.platform}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-brand-yellow hover:border-brand-yellow flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {getSocialIcon(social.iconName)}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright and fineprint */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-slate-400 uppercase tracking-wider text-center sm:text-left">
            © ALRIGHTS RESERVED BY CELEBRATE FX. Est 2024.
          </p>
          <div className="flex gap-6 font-mono text-[10px] uppercase tracking-widest text-slate-500">
            <a href="#about" className="hover:text-brand-yellow transition-colors">
              PRIVACY POLICY
            </a>
            <span>/</span>
            <a href="#services" className="hover:text-brand-yellow transition-colors">
              TERMS OF SERVICE
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
