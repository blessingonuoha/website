import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FAQHero } from "@/components/faq/faq-hero";
import { FAQList } from "@/components/faq/faq-list";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently Asked Questions about Light Brain's IoT and Robotics solutions, products, services, and support.",
  keywords: ["FAQ", "frequently asked questions", "Light Brain", "IoT", "robotics", "support"],
  openGraph: {
    title: "FAQ - Light Brain",
    description: "Frequently Asked Questions about Light Brain's IoT and Robotics solutions",
    type: "website",
  },
};

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <FAQHero />
        <FAQList />
      </main>
      <Footer />
    </div>
  );
}

