import { ArrowUpRight } from "lucide-react";
import { upcomingGigs, pastGigs, type Gig } from "@/data/gigs";
import FadeUp from "@/components/FadeUp";
import SectionHeading from "@/components/SectionHeading";

function GigRow({ gig }: { gig: Gig }) {
  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-espresso/60 py-4 font-mono text-sm">
      <time dateTime={gig.dateISO} className="tabular-nums text-sand/90">
        {gig.date}
      </time>
      <span className="text-amber/50">—</span>
      <span className="text-sand">{gig.venue}</span>
      <span className="text-amber/50">—</span>
      <span className="text-sand/60">{gig.cityCode}</span>
      {gig.ticketUrl ? (
        <a
          href={gig.ticketUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1 text-amber transition-opacity hover:opacity-80"
        >
          Tickets
          <ArrowUpRight size={14} />
        </a>
      ) : null}
    </li>
  );
}

function GigList({ heading, gigs }: { heading: string; gigs: Gig[] }) {
  return (
    <div>
      <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-sand/50">
        {heading}
      </h3>
      <ul className="mt-3">
        {gigs.map((gig) => (
          <GigRow key={`${gig.dateISO}-${gig.venue}`} gig={gig} />
        ))}
      </ul>
    </div>
  );
}

export default function Gigs() {
  return (
    <section id="gigs" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <FadeUp>
          <SectionHeading eyebrow="Live" title="Gigs" />
        </FadeUp>

        <FadeUp className="mt-10">
          {upcomingGigs.length > 0 ? (
            <GigList heading="Upcoming" gigs={upcomingGigs} />
          ) : (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-sand/50">
                Upcoming
              </h3>
              <p className="mt-4 font-mono text-sm text-sand/70">
                Next dates coming soon —{" "}
                <a
                  href="#book"
                  className="text-amber underline-offset-4 hover:underline"
                >
                  book EDN for your event ↓
                </a>
              </p>
            </div>
          )}
        </FadeUp>

        <FadeUp className="mt-12">
          <GigList heading="Past highlights" gigs={pastGigs} />
        </FadeUp>
      </div>
    </section>
  );
}
