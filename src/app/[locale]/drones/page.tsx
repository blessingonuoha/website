import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { DronesHero } from '@/components/drones/drones-hero';
import { DronesFeatures } from '@/components/drones/drones-features';
import { DronesUseCases } from '@/components/drones/drones-use-cases';
import { DronesFAQ } from '@/components/drones/drones-faq';
import { CTASection } from '@/components/cta-section';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Surveillance Drones',
    description:
        '24/7 aerial surveillance and rapid data for informed security operations. Equipped with HD cameras, thermal imaging, night vision and advanced sensors.',
    keywords: ['surveillance drones', 'aerial monitoring', 'security drones', 'thermal imaging', 'drone surveillance', 'aerial security'],
    openGraph: {
        title: 'Surveillance Drones - Light Brain',
        description: '24/7 aerial surveillance and rapid data for informed security operations',
        type: 'website',
    },
};

export default function DronesPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <DronesHero />
                <DronesFeatures />
                <DronesUseCases />
                <DronesFAQ />
                <CTASection />
            </main>
            <Footer />
        </div>
    );
}
