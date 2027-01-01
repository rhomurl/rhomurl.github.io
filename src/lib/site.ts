import { existsSync } from 'node:fs';

export const SITE_URL = 'https://rhomuel.com';
export const SITE_NAME = 'RHOMURL';
export const AUTHOR = 'Rhomuel Brian Macahilig';
export const CALENDLY_URL = 'https://calendly.com/rhomurl/30min';
export const PERSON_ID = `${SITE_URL}/#person`;

export interface ShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

// Share image for pages that do not set their own. Add a 1200x630 file at
// public/assets/og-default.jpg and the next build uses it. Until then it is the profile photo.
export const defaultShareImage: ShareImage = existsSync('public/assets/og-default.jpg')
  ? { url: `${SITE_URL}/assets/og-default.jpg`, width: 1200, height: 630, alt: AUTHOR }
  : { url: `${SITE_URL}/assets/rhomurl_pfp.jpg`, width: 500, height: 500, alt: AUTHOR };
