import Image from "next/image";
import { config } from "@/config";
import { btnPrimary, btnSecondary } from "@/lib/styles";

/** Full-viewport hero with a slow Ken Burns drift and night gradient overlay. */
export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Background image + Ken Burns drift */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 will-change-transform animate-kenburns">
          <Image
            src="/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        {/* Readability overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/55 to-night" />
        <div className="absolute inset-0 bg-night/25" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 py-28">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-amber sm:text-sm">
          YVR — MTL · HOUSE ALL NIGHT
        </p>

        <h1 className="mt-5 font-display text-[clamp(64px,10vw,96px)] font-semibold leading-[0.95] tracking-tight text-sand">
          EDN
        </h1>

        <p className="mt-6 max-w-xl text-balance text-lg text-sand/85 sm:text-xl">
          {config.artist.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#book" className={btnPrimary}>
            Book EDN
          </a>
          <a href="#listen" className={btnSecondary}>
            Listen
          </a>
        </div>
      </div>
    </section>
  );
}
