import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toshio Technology Pvt. Ltd. | Pump & Water-Handling Solutions",
  description: "Leading manufacturer of submersible pumps, sewage pumps, dewatering systems, and complete water-handling solutions for domestic, commercial, and industrial applications. Over a decade of excellence in fluid dynamics.",
  keywords: "submersible pumps, sewage pumps, dewatering pumps, water pumps, industrial pumps, Toshio Technology, pump manufacturer India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
