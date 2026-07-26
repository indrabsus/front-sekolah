import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Building2,
  Calculator,
  Code2,
  Compass,
  Send,
  Trophy,
  TrendingUp,
} from "lucide-react";

export type NodeId =
  | "tentang"
  | "pplg"
  | "pemasaran"
  | "akuntansi"
  | "perkantoran"
  | "ekstrakurikuler"
  | "fasilitas"
  | "kontak";

export type MapNode = {
  id: NodeId;
  label: string;
  angle: number;
  icon: LucideIcon;
  color: string;
};

// Order below = orbit distance order (closest to farthest), each node gets
// its own ring styled after the real Mercury-to-Neptune planet in that slot
// -- see PLANETS in orbit-map.tsx.
export const mapNodes: MapNode[] = [
  { id: "pplg", label: "PPLG", angle: 0, icon: Code2, color: "#6366f1" },
  { id: "pemasaran", label: "Pemasaran", angle: 45, icon: TrendingUp, color: "#f59e0b" },
  { id: "akuntansi", label: "Akuntansi", angle: 90, icon: Calculator, color: "#10b981" },
  { id: "perkantoran", label: "Perkantoran", angle: 135, icon: Briefcase, color: "#a855f7" },
  { id: "tentang", label: "Tentang Kami", angle: 180, icon: Compass, color: "#22d3ee" },
  { id: "ekstrakurikuler", label: "Ekstrakurikuler", angle: 225, icon: Trophy, color: "#fb923c" },
  { id: "fasilitas", label: "Fasilitas", angle: 270, icon: Building2, color: "#38bdf8" },
  { id: "kontak", label: "PPDB & Kontak", angle: 315, icon: Send, color: "#f472b6" },
];

export function getNode(id: NodeId): MapNode {
  const node = mapNodes.find((n) => n.id === id);
  if (!node) throw new Error(`Unknown node: ${id}`);
  return node;
}
