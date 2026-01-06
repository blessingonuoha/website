import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AccessControlHero } from '@/components/access-control/access-control-hero';
import { AccessControlFeatures } from '@/components/access-control/access-control-features';
import { AccessControlFAQ } from '@/components/access-control/access-control-faq';
import { AccessControlCTA } from '@/components/access-control/access-control-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Access Control',
    description:
        'Secure and seamless access solutions. Our state-of-the-art access control systems leverage RFID and biometrics to make entering restricted areas fast and hassle-free while maintaining airtight security.',
    keywords: ['access control', 'RFID', 'biometrics', 'security systems', 'door access', 'access management'],
    openGraph: {
        title: 'Access Control - Light Brain',
        description: 'Secure and seamless access solutions with RFID and biometric technology',
        type: 'website',
    },
};

export default function AccessControlPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <AccessControlHero />
                <AccessControlFeatures />
                <AccessControlFAQ />
                <AccessControlCTA />
            </main>
            <Footer />
        </div>
    );
}
