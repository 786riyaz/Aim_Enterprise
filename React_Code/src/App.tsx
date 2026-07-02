/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import VideoBanner from "./components/VideoBanner";
import SilentSparksSection from "./components/SilentSparksSection";
import FooterSection from "./components/FooterSection";

export default function App() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen text-[#0F172A] select-none selection:bg-brand-yellow selection:text-white">
      {/* Interactive custom mouse-follower cursor */}
      <CustomCursor />

      {/* Corporate Sticky Navbar Overlay */}
      <Navbar />

      <main>
        {/* Section 1: Hero Block */}
        <HeroSection />

        {/* Section 2: About / Agency Presentation Block */}
        <AboutSection />

        {/* Section 3: Services Block */}
        <ServicesSection />

        {/* Section 4: Video Banner Block */}
        <VideoBanner />

        {/* Section 5: CGI Loop Reels Block */}
        <SilentSparksSection />
      </main>

      {/* Corporate Footer Block */}
      <FooterSection />
    </div>
  );
}

