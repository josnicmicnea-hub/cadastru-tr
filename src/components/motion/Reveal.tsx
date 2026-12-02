"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  staggerChildren?: string;
};

/**
 * Soft rise on enter. Never touches opacity, so content stays readable
 * if a trigger misses or the user scrolls quickly.
 */
export function Reveal({ children, className = "", staggerChildren }: RevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = staggerChildren
          ? gsap.utils.toArray<HTMLElement>(root.current!.querySelectorAll(staggerChildren))
          : root.current
            ? [root.current]
            : [];

        if (!targets.length) return;

        gsap.from(targets, {
          y: 24,
          duration: 0.7,
          ease: "power3.out",
          stagger: staggerChildren ? 0.06 : 0,
          immediateRender: false,
          scrollTrigger: {
            trigger: root.current,
            start: "top 92%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
