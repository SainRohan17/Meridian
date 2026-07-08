import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "Meridian",
  description: "Map your client analytics without the overhead. A focused workspace for the data you actually need.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full antialiased selection:bg-[#0A1929]/20 selection:text-white bg-[#F4F6FA] text-slate-900">
        <div className="sn-bg" aria-hidden="true" />
        <div className="sn-noise" aria-hidden="true" />
        <div className="sn-glow-blue" aria-hidden="true" />
        <div className="sn-glow-purple" aria-hidden="true" />
        <div className="sn-glow-cream" aria-hidden="true" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
