/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  paragraph: string;
  imageUrl: string;
  tagline: string;
  reverseLayout: boolean;
}

export interface ReelItem {
  id: string;
  videoUrl: string;
  title: string;
  thumbnailUrl: string;
}

export interface SocialLink {
  platform: string;
  iconName: string;
  href: string;
}
