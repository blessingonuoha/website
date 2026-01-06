import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { StaffManagementHero } from '@/components/staff-management/staff-management-hero';
import { StaffManagementFeatures } from '@/components/staff-management/staff-management-features';
import { StaffManagementFAQ } from '@/components/staff-management/staff-management-faq';
import { StaffManagementCTA } from '@/components/staff-management/staff-management-cta';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Staff & Personnel Management',
    description:
        'Comprehensive staff and personnel management system. Streamline workforce operations with employee management, attendance tracking, leave management, payroll processing, and performance analytics.',
    keywords: ['staff management', 'personnel management', 'HR software', 'attendance tracking', 'payroll', 'workforce management'],
    openGraph: {
        title: 'Staff & Personnel Management - Light Brain',
        description: 'Comprehensive staff and personnel management system',
        type: 'website',
    },
};

export default function StaffManagementPage() {
    return (
        <div className='min-h-screen'>
            <Header />
            <main>
                <StaffManagementHero />
                <StaffManagementFeatures />
                <StaffManagementFAQ />
                <StaffManagementCTA />
            </main>
            <Footer />
        </div>
    );
}

