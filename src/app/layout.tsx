import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Urpe AI Lab | Dashboard 2026",
  description:
    "Panel de monitoreo en tiempo real de proyectos de IA del laboratorio Urpe. Data en vivo desde GitHub API.",
  keywords: ["AI", "dashboard", "GitHub", "monitoring", "Urpe Lab"],
  authors: [{ name: "Urpe AI Lab" }],
  openGraph: {
    title: "Urpe AI Lab | Dashboard 2026",
    description: "Monitoreo avanzado de proyectos de inteligencia artificial.",
    type: "website",
  },
};

/**
 * Viewport configured for all mobile devices:
 * - width=device-width: respect actual screen width
 * - initial-scale=1: no zoom-in on load
 * - viewport-fit=cover: content goes edge-to-edge (notch, Dynamic Island)
 * - interactive-widget=resizes-content: avoid layout shift when keyboard opens
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,   // allow user zoom (accessibility)
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#03030a" },
    { media: "(prefers-color-scheme: light)", color: "#03030a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
