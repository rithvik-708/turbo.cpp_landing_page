import type { Metadata, Viewport } from 'next';
import { Sora, DM_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const sora = Sora({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-sora', display: 'swap' });
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-sans', display: 'swap' });
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' });

const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23080B12'/%3E%3Cpath d='M7 9h18M16 9v15' stroke='%2342D9F5' stroke-width='3'/%3E%3Ccircle cx='16' cy='24' r='2.5' fill='%2378AFFF'/%3E%3C/svg%3E";

export const metadata: Metadata = {
  title: 'Turbo.cpp — LLM inference closer to the metal',
  description:
    'Turbo.cpp is a lightweight, zero-dependency C++20 inference engine for LLaMA-family GGUF models, built around memory-mapped weights, AVX2 kernels and a custom Transformer runtime.',
  icons: { icon: ICON },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080B12',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
