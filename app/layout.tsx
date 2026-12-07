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
  title: "Mahdi Khorshidi - Frontend Engineer",
  description:
    "Senior frontend engineer: headless Shopify and Magento storefronts, React 19, TypeScript and Next.js — with accessibility and performance as hard constraints.",
  openGraph: {
    title: "Mahdi Khorshidi - Frontend Engineer",
    description:
      "Selected projects, the stack behind them, and how I work.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
