"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { storyBeats } from "@/lib/site-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Beat = (typeof storyBeats)[number];

/**
 * Story parallax: the photograph moves against the beats,
 * and a vertical rule draws with the scroll position.
 */
export function StoryStage({ beats }: { beats: readonly Beat[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".story-photo",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          ".story-rule",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: root.current,
              start: "top 75%",
              end: "bottom 55%",
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="surface-paper">
      <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <div className="arch relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]">
          <div className="story-photo absolute inset-[-8%] will-change-transform">
            <Image
              src="/images/story-survey.jpg"
              alt="Măsurători topografice pe teren"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative">
          <p className="type-eyebrow text-beacon">Povestea</p>
          <h2 className="type-h2 mt-4 text-ink">
            De la vânzare blocată la liniște
          </h2>
          <ol className="relative mt-10 space-y-8 pl-8">
            <span
              aria-hidden="true"
              className="story-rule absolute top-1 bottom-1 left-[7px] w-px origin-top bg-ink"
            />
            {beats.map((beat, i) => (
              <li key={beat.title} className="relative">
                <span className="absolute -left-8 top-1 grid h-4 w-4 place-items-center rounded-full bg-paper ring-2 ring-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-beacon">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                  {beat.title}
                </h3>
                <p className="mt-2 max-w-md text-ink-muted">{beat.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
