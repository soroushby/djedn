import Image from "next/image";
import { galleryImages } from "@/config";
import FadeUp from "@/components/FadeUp";
import SectionHeading from "@/components/SectionHeading";

export default function Gallery() {
  return (
    <section id="gallery" className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeUp>
          <SectionHeading eyebrow="Gallery" title="On the floor" />
        </FadeUp>

        <FadeUp className="mt-10">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {galleryImages.map((src, i) => (
              <div
                key={src}
                className="group relative aspect-square overflow-hidden rounded-xl border border-espresso"
              >
                <Image
                  src={src}
                  alt={`EDN live ${i + 1}`}
                  fill
                  loading="lazy"
                  sizes="(min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-amber/0 transition-colors duration-300 group-hover:bg-amber/15" />
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
