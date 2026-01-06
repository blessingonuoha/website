import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactConversation } from "@/components/contact/contact-conversation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Light Brain. We're here to help with your IoT and Robotics solutions. Contact us via phone, email, or fill out our contact form.",
  keywords: [
    "contact light brain",
    "contact us",
    "support",
    "customer service",
    "IoT support",
    "robotics support",
  ],
  openGraph: {
    title: "Contact Us - Light Brain",
    description:
      "Get in touch with Light Brain. We're here to help with your IoT and Robotics solutions.",
    type: "website",
  },
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ContactHero />
        <ContactInfo />
        <ContactConversation />
      </main>
      <Footer />
    </div>
  );
}

