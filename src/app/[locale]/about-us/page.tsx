import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutContent } from "@/components/about/about-content";
import { AboutTeam } from "@/components/about/about-team";
import { AboutContact } from "@/components/about/about-contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Light Brain - Exploring the Nexus of Hardware and Software Excellence. We deliver business-grade IoT and Robotics solutions.",
  keywords: [
    "about light brain",
    "company",
    "mission",
    "vision",
    "IoT company",
    "robotics company",
  ],
  openGraph: {
    title: "About Us - Light Brain",
    description:
      "Learn about Light Brain - Exploring the Nexus of Hardware and Software Excellence",
    type: "website",
  },
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AboutHero />
        <AboutContent />
        <AboutTeam />
        <AboutContact />
      </main>
      <Footer />
    </div>
  );
}
