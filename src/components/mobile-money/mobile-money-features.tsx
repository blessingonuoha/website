'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Wallet, Smartphone, Receipt, Users, Store, BarChart3 } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
        },
    },
};

export function MobileMoneyFeatures() {
    const t = useTranslations('MobileMoneyPage');

    const sections = [
        {
            id: 'mobile-wallet',
            title: t('sections.mobileWallet.title'),
            description: t('sections.mobileWallet.description'),
        },
        {
            id: 'airtime-topup',
            title: t('sections.airtimeTopup.title'),
            description: t('sections.airtimeTopup.description'),
        },
        {
            id: 'bill-payments',
            title: t('sections.billPayments.title'),
            description: t('sections.billPayments.description'),
        },
        {
            id: 'peer-to-peer',
            title: t('sections.peerToPeer.title'),
            description: t('sections.peerToPeer.description'),
        },
        {
            id: 'merchant-payments',
            title: t('sections.merchantPayments.title'),
            description: t('sections.merchantPayments.description'),
        },
        {
            id: 'analytics-reporting',
            title: t('sections.analyticsReporting.title'),
            description: t('sections.analyticsReporting.description'),
        },
    ];

    const features = [
        {
            icon: Wallet,
            title: t('features.mobileWallet.title'),
            description: t('features.mobileWallet.description'),
        },
        {
            icon: Smartphone,
            title: t('features.airtimeTopup.title'),
            description: t('features.airtimeTopup.description'),
        },
        {
            icon: Receipt,
            title: t('features.billPayments.title'),
            description: t('features.billPayments.description'),
        },
        {
            icon: Users,
            title: t('features.peerToPeer.title'),
            description: t('features.peerToPeer.description'),
        },
        {
            icon: Store,
            title: t('features.merchantPayments.title'),
            description: t('features.merchantPayments.description'),
        },
        {
            icon: BarChart3,
            title: t('features.analyticsReporting.title'),
            description: t('features.analyticsReporting.description'),
        },
    ];

    return (
        <div className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Main Sections */}
                <motion.div variants={containerVariants} initial='hidden' whileInView='visible' viewport={{ once: true }} className='space-y-16 mb-20'>
                    {sections.map((section, index) => (
                        <motion.div key={section.id} variants={itemVariants} className='max-w-4xl mx-auto'>
                            <h2 className='text-3xl sm:text-4xl font-bold mb-6 text-white'>{section.title}</h2>
                            <p className='text-lg text-white/80 leading-relaxed'>{section.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Key Features */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-12'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('features.title')}</h2>
                </motion.div>

                <div className='relative overflow-hidden rounded-lg'>
                    <motion.div
                        variants={containerVariants}
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true }}
                        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10 p-6'
                    >
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div key={index} variants={itemVariants}>
                                    <StyledCard icon={Icon} title={feature.title} description={feature.description} />
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
