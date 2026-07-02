/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, ServiceItem, ReelItem, SocialLink } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  { id: "home", label: "HOME", href: "#home" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "services", label: "SERVICES", href: "#services" },
  { id: "portfolio", label: "PORTFOLIO", href: "#portfolio" },
  { id: "contact", label: "CONTACT", href: "#contact" },
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: "s1",
    number: "01",
    title: "SOCIAL MEDIA MARKETING",
    paragraph: "CelebrateFX craft platform-native content, create viral video strategies, and manage influencer partnerships to make your brand part of the conversation and the culture. Let us create, manage, and grow your digital voice authentically and at scale.",
    imageUrl: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&q=80&w=1000",
    tagline: "DESIGNED TO INSPIRE",
    reverseLayout: false,
  },
  {
    id: "s2",
    number: "02",
    title: "PERFORMANCE MARKETING",
    paragraph: "Our performance marketing campaigns are designed to generate revenue, not just reach. We target the right audience, with the right message, at the right time across platforms that matter.",
    imageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=1000",
    tagline: "PERFORMANCE THAT LIFTS YOU HIGHER",
    reverseLayout: true,
  },
  {
    id: "s3",
    number: "03",
    title: "AD SHOOT & COMMERCIAL MARKETING",
    paragraph: "Bring your brand to life with professional ad shoots and commercial production. From storyboarding and scriptwriting to filming and post-production, our creative team produces high-impact content that resonates. Whether it's a product launch, campaign spot, or digital ad, we create visuals that inspire, inform, and convert.",
    imageUrl: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1000",
    tagline: "YOUR BRAND. OUR LENS. ONE STORY.",
    reverseLayout: false,
  },
  {
    id: "s4",
    number: "04",
    title: "SEO & SEM",
    paragraph: "In today’s digital economy, visibility is everything. At CelebrateFX, we help your brand dominate search engines through a powerful mix of Search Engine Optimization (SEO) and Search Engine Marketing (SEM) designed not just to drive traffic, but to drive results.",
    imageUrl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=1000",
    tagline: "RANK HIGHER GROW FASTER",
    reverseLayout: true,
  },
];

export const REEL_ITEMS: ReelItem[] = [
  {
    id: "r1",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-liquid-paint-mixing-underwater-42994-large.mp4",
    title: "Creative Paint Swirls",
    thumbnailUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: "r2",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-colorful-neon-laser-lights-background-42171-large.mp4",
    title: "Neon Laser Lights",
    thumbnailUrl: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: "r3",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-flying-through-neon-wireframe-lines-41561-large.mp4",
    title: "Neon Cyber Grid",
    thumbnailUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: "r4",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-thick-liquid-gold-paint-swirling-background-43093-large.mp4",
    title: "Liquid Golden Splashes",
    thumbnailUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: "r5",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-posing-in-neon-lights-40149-large.mp4",
    title: "Surreal Fashion Model",
    thumbnailUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: "r6",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-with-neon-lights-40018-large.mp4",
    title: "Modern CGI Dance",
    thumbnailUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=500",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "LinkedIn", iconName: "Linkedin", href: "https://www.linkedin.com/company/celebratefx-media-agency/" },
  { platform: "WhatsApp", iconName: "MessageCircle", href: "https://wa.link/sdvwm9" },
  { platform: "Instagram", iconName: "Instagram", href: "https://www.instagram.com/celebratefx_bh/" },
  { platform: "TikTok", iconName: "Music", href: "https://www.tiktok.com/@celebrate.fx?lang=en" },
  { platform: "Facebook", iconName: "Facebook", href: "https://www.facebook.com/CelebrateFX" },
  { platform: "YouTube", iconName: "Youtube", href: "https://www.youtube.com/@CELEBRATEFX" },
];
