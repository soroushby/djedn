export type Gig = {
  /** ISO date, used for the <time> machine-readable attribute and sorting. */
  dateISO: string;
  /** Display date in tracklist style, e.g. "24 MAY 26". */
  date: string;
  venue: string;
  city: string;
  /** Short city code shown in mono, e.g. "YVR" / "MTL". */
  cityCode: string;
  /** Optional ticket link (mainly for upcoming dates). */
  ticketUrl?: string;
};

/**
 * Upcoming dates — empty for now. When EDN has confirmed shows, add rows here
 * and the "Upcoming" list renders automatically (with the empty state hidden).
 */
export const upcomingGigs: Gig[] = [];

/** Past highlights — most recent first. */
export const pastGigs: Gig[] = [
  {
    dateISO: "2026-05-24",
    date: "24 MAY 26",
    venue: "La Caviare",
    city: "Montréal",
    cityCode: "MTL",
  },
  {
    dateISO: "2026-04-12",
    date: "12 APR 26",
    venue: "Soleil Rooftop Series",
    city: "Vancouver",
    cityCode: "YVR",
  },
  {
    dateISO: "2025-09-06",
    date: "06 SEP 25",
    venue: "Private Boat Party",
    city: "Vancouver",
    cityCode: "YVR",
  },
  {
    dateISO: "2025-08-16",
    date: "16 AUG 25",
    venue: "Soleil Rooftop Series",
    city: "Vancouver",
    cityCode: "YVR",
  },
  {
    dateISO: "2025-07-19",
    date: "19 JUL 25",
    venue: "La Caviare",
    city: "Montréal",
    cityCode: "MTL",
  },
  {
    dateISO: "2025-06-21",
    date: "21 JUN 25",
    venue: "Private Wedding",
    city: "Montréal",
    cityCode: "MTL",
  },
];
