import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CargoManagementHero } from '@/components/cargo-management/cargo-management-hero';
import { CargoManagementFeatures } from '@/components/cargo-management/cargo-management-features';
import { CargoManagementFAQ } from '@/components/cargo-management/cargo-management-faq';
import { CargoManagementCTA } from '@/components/cargo-management/cargo-management-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Cargo & Parcel Management',
    description:
        'Efficient cargo and parcel management solutions. Streamline your logistics operations with real-time tracking, centralized inventory, customs management, and comprehensive analytics.',
    keywords: ['cargo management', 'parcel management', 'logistics', 'inventory management', 'tracking', 'supply chain'],
    openGraph: {
        title: 'Cargo & Parcel Management - Light Brain',
        description: 'Efficient cargo and parcel management solutions for streamlined logistics operations',
        type: 'website',
    },
};

export default function CargoManagementPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <CargoManagementHero />
                <CargoManagementFeatures />
                <CargoManagementFAQ />
                <CargoManagementCTA />
            </main>
            <Footer />
        </div>
    );
}

