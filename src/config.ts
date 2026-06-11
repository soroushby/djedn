/**
 * Central site configuration — Amir's real content drops in here without
 * touching any components. Replace the placeholder URLs / handles / endpoint
 * values below.
 */

export const config = {
  artist: {
    name: "Amir Edn",
    alias: "EDN",
    role: "House DJ",
    cities: "Vancouver & Montréal",
    tagline:
      "House all night — warm, melodic grooves at golden hour to hypnotic sets at 2 a.m.",
  },

  contact: {
    // Replace with the real booking inbox.
    bookingEmail: "bookings@djedn.ca",
  },

  social: {
    soundcloud: "https://soundcloud.com/amiraliedn",
    youtube: "https://www.youtube.com/@amiraliedn",
    instagram: "https://www.instagram.com/amiraliedn",
    instagramHandle: "@amiraliedn",
  },

  /**
   * SoundCloud track/set URLs for the "Latest sets" player stack.
   * Use the public page URL of each track or set (the SoundCloud player
   * resolves it). Supports 1–3 entries.
   */
  soundcloudTracks: [
    "https://soundcloud.com/amiraliedn/sunset-rooftop-mix",
    "https://soundcloud.com/amiraliedn/late-night-house-set",
  ] as const,

  /**
   * Formspree form endpoint — create a form at https://formspree.io and paste
   * its endpoint here (looks like https://formspree.io/f/abcdwxyz).
   */
  formspreeEndpoint: "https://formspree.io/f/your-form-id",
} as const;

/** Right-side anchor links in the sticky nav ("Book" is rendered separately as a button). */
export const navLinks = [
  { label: "Listen", href: "#listen" },
  { label: "Gigs", href: "#gigs" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
] as const;

/** Booking form — event type options. */
export const eventTypes = [
  "Club night",
  "Private party",
  "Wedding",
  "Corporate",
  "Festival",
  "Other",
] as const;

/** Booking form — budget ranges (optional). */
export const budgetRanges = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

/** Gallery placeholder images (swap files in /public, keep the names). */
export const galleryImages = Array.from(
  { length: 9 },
  (_, i) => `/gallery-${i + 1}.jpg`,
);
