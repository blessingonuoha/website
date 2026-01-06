import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SmartTrafficHero } from '@/components/smart-traffic-monitoring/smart-traffic-hero';
import { SmartTrafficFeatures } from '@/components/smart-traffic-monitoring/smart-traffic-features';
import { SmartTrafficUseCases } from '@/components/smart-traffic-monitoring/smart-traffic-use-cases';
import { SmartTrafficBenefits } from '@/components/smart-traffic-monitoring/smart-traffic-benefits';
import { SmartTrafficFAQ } from '@/components/smart-traffic-monitoring/smart-traffic-faq';
import { SmartTrafficCTA } from '@/components/smart-traffic-monitoring/smart-traffic-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Smart Traffic Monitoring',
    description:
        'Traffic monitoring using Distributed Acoustic Sensing (DAS). Smarter traffic insights through sound with fiber optic technology for real-time vehicle detection, classification, and flow analysis.',
    keywords: [
        'traffic monitoring',
        'DAS',
        'distributed acoustic sensing',
        'fiber optic sensors',
        'smart traffic',
        'vehicle detection',
        'traffic analytics',
    ],
    openGraph: {
        title: 'Smart Traffic Monitoring - Light Brain',
        description: 'Smarter Traffic Insights Through Sound with DAS Technology',
        type: 'website',
    },
};

export default function SmartTrafficMonitoringPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <SmartTrafficHero />
                <SmartTrafficFeatures />
                <SmartTrafficUseCases />
                <SmartTrafficBenefits />
                <SmartTrafficFAQ />
                <SmartTrafficCTA />
            </main>
            <Footer />
        </div>
    );
}

