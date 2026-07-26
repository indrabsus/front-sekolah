"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { OrbitMap } from "./orbit-map";
import { DetailPanel, type PanelRect } from "./detail-panel";
import { TentangPanel } from "./panels/tentang-panel";
import { JurusanPanel } from "./panels/jurusan-panel";
import { EkstrakurikulerPanel } from "./panels/ekstrakurikuler-panel";
import { FasilitasPanel } from "./panels/fasilitas-panel";
import { KontakPanel } from "./panels/kontak-panel";
import { Starfield } from "@/components/ui/starfield";
import { AssistantPanel } from "@/components/assistant/assistant-panel";
import { getNode, type NodeId } from "@/data/nodes";
import { jurusanList, site } from "@/data/site";

function rectToPanelRect(rect: DOMRect): PanelRect {
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
}

function targetRect(): PanelRect {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const mx = w < 640 ? 10 : Math.min(64, w * 0.07);
  const my = w < 640 ? 10 : Math.min(48, h * 0.07);
  return { top: my, left: mx, width: w - mx * 2, height: h - my * 2 };
}

function renderPanelContent(id: NodeId) {
  switch (id) {
    case "tentang":
      return <TentangPanel />;
    case "ekstrakurikuler":
      return <EkstrakurikulerPanel />;
    case "fasilitas":
      return <FasilitasPanel />;
    case "kontak":
      return <KontakPanel />;
    default: {
      const jurusan = jurusanList.find((j) => j.slug === id);
      if (!jurusan) return null;
      return <JurusanPanel jurusan={jurusan} />;
    }
  }
}

export function MapExperience() {
  const [openId, setOpenId] = useState<NodeId | null>(null);
  const [rects, setRects] = useState<{ origin: PanelRect; target: PanelRect } | null>(null);

  function handleSelect(id: NodeId, domRect: DOMRect) {
    setRects({ origin: rectToPanelRect(domRect), target: targetRect() });
    setOpenId(id);
  }

  function handleClose() {
    setOpenId(null);
  }

  const activeNode = openId ? getNode(openId) : null;

  return (
    <div className="relative min-h-svh w-full bg-background lg:h-svh lg:overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_30%,rgba(99,102,241,0.2),transparent)]" />
      <Starfield density={140} className="absolute inset-0 h-full w-full" />

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass absolute left-4 top-4 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:left-6 sm:top-6"
      >
        <Image
          src="/logo-sekolah.png"
          alt={site.name}
          width={36}
          height={36}
          className="h-8 w-8 rounded-full object-contain sm:h-9 sm:w-9"
          priority
        />
        <span className="font-display text-sm font-bold leading-tight text-foreground sm:text-base">
          {site.shortName}
          <span className="block text-[10px] font-normal tracking-wide text-muted">{site.tagline}</span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: openId ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-none absolute inset-x-0 top-24 z-10 hidden justify-center lg:top-6 lg:flex"
      >
        <span className="rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-accent">
          Klik planet untuk menjelajah
        </span>
      </motion.div>

      <div className="relative z-0 flex min-h-svh w-full flex-col lg:h-svh lg:flex-row">
        <motion.div
          animate={{ opacity: openId ? 0.15 : 1, scale: openId ? 0.94 : 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-1 items-center justify-center px-4 pb-10 pt-28 lg:pb-4 lg:pt-24"
        >
          <OrbitMap paused={openId !== null} onSelect={handleSelect} />
        </motion.div>

        <div className="relative z-0 flex w-full shrink-0 justify-center px-4 pb-6 lg:h-full lg:w-[380px] lg:justify-stretch lg:p-6 lg:pt-24 xl:w-[420px]">
          <AssistantPanel className="w-full max-w-md lg:h-full lg:max-w-none" />
        </div>
      </div>

      <p className="pointer-events-none absolute inset-x-0 bottom-1 z-10 text-center text-[10px] text-muted/70">
        Created By Indra Batara, S.Pd., Gr. (Rekayasa Perangkat Lunask)
      </p>

      <AnimatePresence onExitComplete={() => setRects(null)}>
        {openId && activeNode && rects ? (
          <DetailPanel
            key={openId}
            originRect={rects.origin}
            targetRect={rects.target}
            accent={activeNode.color}
            title={activeNode.label}
            onClose={handleClose}
          >
            {renderPanelContent(openId)}
          </DetailPanel>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
