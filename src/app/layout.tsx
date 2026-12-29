import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ShopProvider } from "@/context/ShopContext";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Freshmart | Fresh Produce Market",
    template: "%s | Freshmart",
  },
  description:
    "Shop fresh fruits, vegetables and herbs by kilogram, piece, pack or bunch.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">

        <ShopProvider>

          <Header />

          {children}

          <Footer />

        </ShopProvider>

      </body>
    </html>
  );
}