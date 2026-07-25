import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const siteName = "SMK Sangkuriang 1 Cimahi";

export const metadata: Metadata = {
  title: `${siteName} — Sekolah Masa Depan, Siap Kerja & Berteknologi`,
  description:
    "SMK Sangkuriang 1 Cimahi membuka 4 kompetensi keahlian: PPLG, Pemasaran, Akuntansi, dan Manajemen Perkantoran. Belajar dengan fasilitas modern dan kurikulum berbasis teknologi.",
  icons: {
    icon: "/logo-sekolah.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
