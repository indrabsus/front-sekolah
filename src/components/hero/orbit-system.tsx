"use client";

import Image from "next/image";
import Link from "next/link";
import { Briefcase, Calculator, Code2, TrendingUp } from "lucide-react";
import { jurusanList } from "@/data/site";

const icons = [Code2, TrendingUp, Calculator, Briefcase];

const orbits = jurusanList.map((jurusan, i) => ({
  jurusan,
  Icon: icons[i % icons.length],
  sizePercent: [44, 66, 88, 110][i % 4],
  duration: [16, 24, 32, 42][i % 4],
  reverse: i % 2 === 1,
}));

export function OrbitSystem() {
  return (
    <div className="relative aspect-square w-[280px] sm:w-[380px] md:w-[440px] lg:w-[500px]">
      {/* ambient glow */}
      <div className="absolute inset-[18%] rounded-full bg-primary/30 blur-3xl animate-pulse-glow" />

      {/* orbit rings (static guides) */}
      {orbits.map(({ sizePercent }, i) => (
        <div
          key={`ring-${i}`}
          className="absolute rounded-full border border-white/10"
          style={{ inset: `${(100 - sizePercent) / 2}%` }}
        />
      ))}

      {/* sun */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-surface shadow-[0_0_50px_10px_rgba(99,102,241,0.45)] sm:h-20 sm:w-20 md:h-24 md:w-24">
          <Image
            src="/logo-sekolah.png"
            alt="Logo Sekolah"
            width={56}
            height={56}
            className="h-9 w-9 rounded-full object-contain sm:h-12 sm:w-12 md:h-14 md:w-14"
            priority
          />
        </div>
      </div>

      {/* orbiting planets */}
      {orbits.map(({ jurusan, Icon, sizePercent, duration, reverse }) => (
        <div
          key={jurusan.slug}
          className="absolute"
          style={{
            inset: `${(100 - sizePercent) / 2}%`,
            animation: `${reverse ? "spin-reverse" : "spin"} ${duration}s linear infinite`,
          }}
        >
          <div
            className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
            style={{ animation: `${reverse ? "spin" : "spin-reverse"} ${duration}s linear infinite` }}
          >
            <Link
              href={`#jurusan-${jurusan.slug}`}
              className="group flex flex-col items-center gap-1.5"
              title={jurusan.shortName}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-125 sm:h-11 sm:w-11"
                style={{
                  borderColor: `${jurusan.color}55`,
                  background: `${jurusan.color}22`,
                  boxShadow: `0 0 22px 2px ${jurusan.color}55`,
                }}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: jurusan.color }} strokeWidth={2.2} />
              </span>
              <span className="whitespace-nowrap rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 sm:text-xs">
                {jurusan.shortName}
              </span>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
