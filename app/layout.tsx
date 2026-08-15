import type { Metadata, Viewport } from "next";
import { Baloo_2, Yatra_One } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin", "devanagari"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-baloo",
});

const yatra = Yatra_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  display: "swap",
  variable: "--font-yatra",
});

export const metadata: Metadata = {
  title: "Arpit Bala — Listen",
  description:
    "Stream Arpit Bala's music. Maharani, Bargad, Rakhlo Tum Chupaake, Gulabo and more.",
  openGraph: {
    title: "Arpit Bala — Listen",
    description: "Stream Arpit Bala's music.",
    type: "music.playlist",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${baloo.variable} ${yatra.variable}`}>
      <body className="bg-black text-white font-sans antialiased selection:bg-accent/30">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
