"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { workSteps } from "@/lib/site-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Step = (typeof workSteps)[number];

/**
 * Desktop: vertical scroll drives a horizontal step track (ScrollTrigger pin + scrub).
 * The pinned element is the section; only the inner track moves.
 * Mobile and reduced-motion: a normal vertical list, no pin.
 */
export function ProcessRail({ steps }: { steps: readonly Step[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const track = root.current?.querySelector<HTMLElement>(".process-track");
        if (!track) return;

        const distance = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            pin: true,
            start: "top 72px",
            end: () => `+=${Math.max(distance(), 1)}`,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="surface-sand">
      <div className="wrap flex flex-wrap items-end justify-between gap-4 pt-16">
        <div>
          <p className="type-eyebrow text-beacon">Pași</p>
          <h2 className="type-h2 mt-4 text-ink">
            Cum lucrăm
          </h2>
        </div>
        <Link href="/cum-lucram" className="btn btn-secondary">
          Procesul pe larg
        </Link>
      </div>

      {/* Clip lives on a child so the pinned section itself is not overflow-hidden */}
      <div className="mt-8 overflow-hidden pb-16">
        <div className="process-track flex flex-col gap-4 px-[var(--gutter)] min-[900px]:w-max min-[900px]:flex-row">
          {steps.map((step, i) => (
            <article
              key={step.title}
              className="w-full shrink-0 rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgb(16_20_28/0.5)] ring-1 ring-line min-[900px]:w-[22rem]"
            >
              <p className="font-serif text-5xl font-semibold text-beacon">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-ink-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
