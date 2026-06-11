import { eyebrow as eyebrowClass } from "@/lib/styles";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  className?: string;
};

/** Mono eyebrow + Unbounded section title, used across sections for consistency. */
export default function SectionHeading({
  eyebrow,
  title,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow ? <p className={eyebrowClass}>{eyebrow}</p> : null}
      <h2 className="mt-3 font-display text-[clamp(32px,5vw,40px)] font-semibold leading-tight text-sand">
        {title}
      </h2>
    </div>
  );
}
