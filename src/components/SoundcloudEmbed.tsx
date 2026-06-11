"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

/**
 * Lazy SoundCloud player — the iframe only mounts once the block is near the
 * viewport (IntersectionObserver), keeping the embed off the critical path.
 */
export default function SoundcloudEmbed({
  trackUrl,
  title,
}: {
  trackUrl: string;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    trackUrl,
  )}&color=%23E8A33D&auto_play=false&show_user=true&show_teaser=false`;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-espresso bg-espresso/40"
    >
      {visible ? (
        <iframe
          title={title}
          width="100%"
          height="166"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          loading="lazy"
          src={src}
          className="block"
        />
      ) : (
        <div className="flex h-[166px] w-full items-center gap-4 px-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber text-night">
            <Play size={20} className="translate-x-0.5" fill="currentColor" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-sand/60">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
