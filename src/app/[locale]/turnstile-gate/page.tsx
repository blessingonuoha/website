import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { TurnstileGateHero } from '@/components/turnstile-gate/turnstile-gate-hero';
import { TurnstileGateFeatures } from '@/components/turnstile-gate/turnstile-gate-features';
import { TurnstileGateFAQ } from '@/components/turnstile-gate/turnstile-gate-faq';
import { CTASection } from '@/components/cta-section';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Turnstile Gate',
    description:
        'Secure access control with turnstile gates. Our advanced turnstile gate systems provide secure and efficient access control for high-traffic areas with intelligent access management.',
    keywords: ['turnstile gate', 'access control', 'security gates', 'entry control', 'physical barriers', 'access management'],
    openGraph: {
        title: 'Turnstile Gate - Light Brain',
        description: 'Secure access control with turnstile gates for high-traffic areas',
        type: 'website',
    },
};

export default function TurnstileGatePage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <TurnstileGateHero />
                <TurnstileGateFeatures />
                <TurnstileGateFAQ />
                <CTASection />
            </main>
            <Footer />
        </div>
    );
}

