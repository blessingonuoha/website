import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { TechnologySection } from "@/components/technology-section";
import { SoftwareSection } from "@/components/software-section";
import { WhyChooseUs } from "@/components/why-choose-us";
import { Testimonials } from "@/components/testimonials";
import { Projects } from "@/components/projects";
import { ContactForm } from "@/components/contact-form";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <TechnologySection />
        <SoftwareSection />
        <WhyChooseUs />
        <Testimonials />
        <Projects />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
