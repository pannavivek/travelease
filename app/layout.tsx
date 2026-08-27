import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";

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
  metadataBase: new URL("https://travelease.com"),

  title: {
    default: "TravelEase",
    template: "%s | TravelEase",
  },

  description:
    "Discover amazing tour packages across India with TravelEase.",

  openGraph: {
    title: "TravelEase",
    description:
      "Discover amazing tour packages across India with TravelEase.",
    siteName: "TravelEase",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">

        {children}

  <Toaster
    position="top-right"
    richColors
    closeButton
  />
      </body>
    </html>
  );
}