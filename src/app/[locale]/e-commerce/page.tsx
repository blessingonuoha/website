import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ECommerceHero } from '@/components/e-commerce/e-commerce-hero';
import { ECommerceFeatures } from '@/components/e-commerce/e-commerce-features';
import { ECommerceFAQ } from '@/components/e-commerce/e-commerce-faq';
import { ECommerceCTA } from '@/components/e-commerce/e-commerce-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'E-Commerce',
    description:
        'Scalable e-commerce platform for multi-vendor marketplaces. Build powerful online stores with integrated payments, vendor management, and advanced analytics.',
    keywords: ['e-commerce', 'marketplace', 'multi-vendor', 'online store', 'digital payments', 'vendor management'],
    openGraph: {
        title: 'E-Commerce - Light Brain',
        description: 'Scalable e-commerce platform for multi-vendor marketplaces',
        type: 'website',
    },
};

export default function ECommercePage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <ECommerceHero />
                <ECommerceFeatures />
                <ECommerceFAQ />
                <ECommerceCTA />
            </main>
            <Footer />
        </div>
    );
}

