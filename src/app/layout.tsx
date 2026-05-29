import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Profitable Living Network — Wisdom for Purposeful Living",
    template: "%s | Profitable Living Network",
  },
  description:
    "A wisdom-centered Christian mentoring and consultancy platform. Belonging to God gives you an edge in life, you only need to know how to make it count.",
  keywords: [
    "Christian mentoring",
    "wisdom",
    "profitable living",
    "Peter Olusanjo",
    "life coaching",
    "spiritual growth",
    "leadership",
  ],
  openGraph: {
    title: "Profitable Living Network",
    description:
      "Belonging to God gives you an edge in life, you only need to know how to make it count.",
    type: "website",
    locale: "en_US",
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
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
