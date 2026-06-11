import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import SectionHeading from "@/components/SectionHeading";

const tags = ["House", "Melodic", "Afro House"];

export default function About() {
  return (
    <section id="about" className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <FadeUp>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-espresso">
            <Image
              src="/about.jpg"
              alt="EDN portrait"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <SectionHeading eyebrow="About" title="EDN" />
          <p className="mt-6 text-lg leading-relaxed text-sand/85">
            Amir Edn, known as EDN, is a house DJ splitting his time between
            Vancouver and Montréal. His sets move from warm, melodic grooves to
            hypnotic late-night house — built for rooftops at golden hour and
            dance floors at 2 a.m. He has played rooms and rooftops across both
            cities, including La Caviare in Montréal.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2 font-mono text-xs uppercase tracking-[0.12em]">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-espresso bg-espresso/40 px-3 py-1.5 text-sand/80"
              >
                {tag}
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
