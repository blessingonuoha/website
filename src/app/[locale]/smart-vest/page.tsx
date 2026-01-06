import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { SmartVestHero } from '@/components/smart-vest/smart-vest-hero';
import { SmartVestFeatures } from '@/components/smart-vest/smart-vest-features';
import { SmartVestFAQ } from '@/components/smart-vest/smart-vest-faq';
import { SmartVestCTA } from '@/components/smart-vest/smart-vest-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Smart Athlete Vest',
    description:
        'Train smarter, perform better. Our revolutionary smart vests empower athletes and coaches with real-time biometric data for optimized training and injury prevention.',
    keywords: ['smart athlete vest', 'biometric tracking', 'athlete performance', 'sports technology', 'wearable sensors', 'athlete monitoring'],
    openGraph: {
        title: 'Smart Athlete Vest - Light Brain',
        description: 'Train smarter, perform better with real-time biometric data for optimized training and injury prevention',
        type: 'website',
    },
};

export default function SmartVestPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <SmartVestHero />
                <SmartVestFeatures />
                <SmartVestFAQ />
                <SmartVestCTA />
            </main>
            <Footer />
        </div>
    );
}
