import { config } from "@/config";
import {
  SoundcloudIcon,
  YoutubeIcon,
  InstagramIcon,
} from "@/components/icons";

const socials = [
  {
    label: "SoundCloud",
    href: config.social.soundcloud,
    Icon: SoundcloudIcon,
  },
  { label: "YouTube", href: config.social.youtube, Icon: YoutubeIcon },
  { label: "Instagram", href: config.social.instagram, Icon: InstagramIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-espresso bg-espresso/30 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <a
          href="#top"
          className="font-display text-3xl font-semibold tracking-tight text-sand transition-colors hover:text-amber"
        >
          EDN
        </a>

        <div className="flex items-center gap-3">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso text-sand/80 transition-colors hover:border-amber/60 hover:text-amber"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <a
          href={`mailto:${config.contact.bookingEmail}`}
          className="font-body text-sm text-sand/70 transition-colors hover:text-amber"
        >
          {config.contact.bookingEmail}
        </a>

        <div className="flex flex-col items-center gap-2 text-xs text-sand/40">
          <span className="font-body">© 2026 EDN</span>
          <span className="font-mono uppercase tracking-[0.18em]">
            YVR — MTL
          </span>
        </div>
      </div>
    </footer>
  );
}
