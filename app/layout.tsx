import type { Metadata } from "next";
import { Anton, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
});

const body = Archivo({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "900"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MICKY'S TRUCK REPAIR · Florin Perkins · Sacramento Diesel & Fleet",
  description:
    "Diesel, semi-truck, and commercial-fleet repair on Florin Perkins Road. Owner-operated by Minh Tien. BBB Accredited since 2017. 4.7★ across 50 reviews. 916-228-4296.",
  openGraph: {
    title: "Micky's Truck Repair · Sacramento Diesel & Fleet",
    description:
      "BBB-Accredited diesel and semi-truck repair on Florin Perkins Rd. Owner-operated since 2017.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
