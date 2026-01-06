import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MobileMoneyHero } from '@/components/mobile-money/mobile-money-hero';
import { MobileMoneyFeatures } from '@/components/mobile-money/mobile-money-features';
import { MobileMoneyFAQ } from '@/components/mobile-money/mobile-money-faq';
import { MobileMoneyCTA } from '@/components/mobile-money/mobile-money-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Mobile Money',
    description:
        'Secure mobile money platform for cashless payments. Enable digital financial services for unbanked and underserved communities with SMS, USSD, and smartphone apps.',
    keywords: ['mobile money', 'cashless payments', 'digital wallet', 'financial services', 'USSD', 'SMS payments'],
    openGraph: {
        title: 'Mobile Money - Light Brain',
        description: 'Secure mobile money platform for cashless payments',
        type: 'website',
    },
};

export default function MobileMoneyPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <MobileMoneyHero />
                <MobileMoneyFeatures />
                <MobileMoneyFAQ />
                <MobileMoneyCTA />
            </main>
            <Footer />
        </div>
    );
}

