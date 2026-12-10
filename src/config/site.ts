// Single source of truth for brand details used across the site.
// Replace placeholders here when real accounts exist.
export const site = {
  name: 'Shoppeeyy',
  email: 'toshoppeeyy@gmail.com',
  // Set to null to render a non-clickable placeholder instead.
  instagramUrl: 'https://www.instagram.com/shoppeeyy/' as string | null,
  // Optional email-collection endpoint (e.g. https://formspree.io/f/xxxx).
  // Set VITE_SUBSCRIBE_ENDPOINT at build time to enable real sign-ups.
  subscribeEndpoint: (import.meta.env.VITE_SUBSCRIBE_ENDPOINT as string | undefined) || null,
} as const
