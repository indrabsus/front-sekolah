"use client";

import { useEffect, useState } from "react";
import { MapExperience } from "@/components/map/map-experience";
import { SimpleSite } from "@/components/site/simple-site";

// Phones get the plain sectioned site; tablet & desktop get the animated
// orbit map + VRM assistant experience. Split by JS (not just CSS) so the
// heavy three.js/VRM bundle never loads on phones at all.
const DESKTOP_QUERY = "(min-width: 768px)";

export function ResponsiveHome() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    setIsDesktop(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  if (isDesktop === null) return <div className="min-h-svh w-full bg-background" />;
  return isDesktop ? <MapExperience /> : <SimpleSite />;
}
