import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import type { Metadata } from "next";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Light Brain - IoT & Robotics Solutions",
    template: "%s | Light Brain",
  },
  description: "Exploring the Nexus of Hardware and Software Excellence. Delivering business-grade IoT and Robotics products including Surveillance Drones, Smart Athlete Vests, Access Control, and Smart Traffic Monitoring systems.",
  keywords: ["IoT", "Robotics", "Surveillance Drones", "Smart Technology", "Hardware Solutions", "Software Solutions", "Access Control", "Traffic Monitoring"],
  authors: [{ name: "Light Brain" }],
  creator: "Light Brain",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lightbraincm.com",
    siteName: "Light Brain",
    title: "Light Brain - IoT & Robotics Solutions",
    description: "Exploring the Nexus of Hardware and Software Excellence",
  },
  twitter: {
    card: "summary_large_image",
    title: "Light Brain - IoT & Robotics Solutions",
    description: "Exploring the Nexus of Hardware and Software Excellence",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
