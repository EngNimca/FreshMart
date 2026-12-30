import type { Metadata } from "next";
import type { ReactNode } from "react";

import {
  Inter,
  Plus_Jakarta_Sans,
} from "next/font/google";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { ShopProvider } from "@/context/ShopContext";
import { siteConfig } from "@/lib/site";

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
  metadataBase: siteConfig.url,

  title: {
    default: siteConfig.title,
    template: "%s | Freshmart",
  },

  description: siteConfig.description,

  applicationName: "Freshmart",

  category: "Shopping",

  robots: {
    index: siteConfig.indexable,
    follow: true,
  },

  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: siteConfig.title,
    description: siteConfig.description,
  },

  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.description,
  },

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">

        {/* Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ShopProvider>

          <Header />

          <div
            id="main-content"
            tabIndex={-1}
            className="flex-1"
          >
            {children}
          </div>

          <Footer />

        </ShopProvider>

      </body>
    </html>
  );
}