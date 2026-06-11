import type { Metadata, Viewport } from "next";
import { Unbounded, Instrument_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-unbounded",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-instrument",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://djedn.ca"),
  title: "EDN — House DJ | Vancouver & Montréal",
  description:
    "Amir Edn (EDN) is a house DJ between Vancouver and Montréal — warm, melodic grooves to hypnotic late-night house. Book EDN for clubs, rooftops, private events and weddings.",
  keywords: [
    "EDN",
    "Amir Edn",
    "house DJ",
    "Vancouver DJ",
    "Montréal DJ",
    "afro house",
    "DJ booking",
  ],
  openGraph: {
    title: "EDN — House DJ | Vancouver & Montréal",
    description:
      "House all night — warm, melodic grooves to hypnotic late-night house. Book EDN for your event.",
    url: "/",
    siteName: "EDN",
    type: "website",
    locale: "en_CA",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "EDN — House DJ, Vancouver & Montréal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EDN — House DJ | Vancouver & Montréal",
    description:
      "House all night — warm, melodic grooves to hypnotic late-night house. Book EDN for your event.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#14100e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${instrument.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
