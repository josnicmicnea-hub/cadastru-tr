"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Keeps ScrollTrigger aligned with real layout after navigation and image load.
 * Does not hijack the scroller.
 */
export function ScrollBridge() {
  const pathname = usePathname();

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    const later = window.setTimeout(refresh, 350);
    window.addEventListener("load", refresh);
    return () => {
      window.clearTimeout(later);
      window.removeEventListener("load", refresh);
    };
  }, [pathname]);

  return null;
}
