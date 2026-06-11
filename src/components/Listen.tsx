import { ArrowUpRight } from "lucide-react";
import { config } from "@/config";
import FadeUp from "@/components/FadeUp";
import SectionHeading from "@/components/SectionHeading";
import SoundcloudEmbed from "@/components/SoundcloudEmbed";
import {
  SoundcloudIcon,
  YoutubeIcon,
  InstagramIcon,
} from "@/components/icons";

const links = [
  {
    label: "SoundCloud",
    href: config.social.soundcloud,
    Icon: SoundcloudIcon,
  },
  { label: "YouTube", href: config.social.youtube, Icon: YoutubeIcon },
  {
    label: `Instagram ${config.social.instagramHandle}`,
    href: config.social.instagram,
    Icon: InstagramIcon,
  },
];

export default function Listen() {
  return (
    <section id="listen" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <FadeUp>
          <SectionHeading eyebrow="Latest sets" title="Listen" />
        </FadeUp>

        <div className="mt-10 space-y-4">
          {config.soundcloudTracks.map((url, i) => (
            <FadeUp key={url} delay={i * 0.08}>
              <SoundcloudEmbed trackUrl={url} title={`EDN — Set ${i + 1}`} />
            </FadeUp>
          ))}
        </div>

        <FadeUp>
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-espresso bg-espresso/30 px-4 py-2.5 font-body text-sm text-sand/85 transition-colors hover:border-amber/60 hover:text-amber"
              >
                <Icon className="h-[18px] w-[18px]" />
                {label}
                <ArrowUpRight
                  size={15}
                  className="opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
