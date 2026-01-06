'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Package, Warehouse, FileCheck, BarChart3, Shield, Headphones } from 'lucide-react';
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

export function CargoManagementFeatures() {
    const t = useTranslations('CargoManagementPage');

    const sections = [
        {
            id: 'real-time-tracking',
            title: t('sections.realTimeTracking.title'),
            description: t('sections.realTimeTracking.description'),
        },
        {
            id: 'centralized-inventory',
            title: t('sections.centralizedInventory.title'),
            description: t('sections.centralizedInventory.description'),
        },
        {
            id: 'customs-management',
            title: t('sections.customsManagement.title'),
            description: t('sections.customsManagement.description'),
        },
        {
            id: 'analytics-reporting',
            title: t('sections.analyticsReporting.title'),
            description: t('sections.analyticsReporting.description'),
        },
        {
            id: 'security',
            title: t('sections.security.title'),
            description: t('sections.security.description'),
        },
        {
            id: 'support-training',
            title: t('sections.supportTraining.title'),
            description: t('sections.supportTraining.description'),
        },
    ];

    const features = [
        {
            icon: Package,
            title: t('features.realTimeTracking.title'),
            description: t('features.realTimeTracking.description'),
        },
        {
            icon: Warehouse,
            title: t('features.inventoryManagement.title'),
            description: t('features.inventoryManagement.description'),
        },
        {
            icon: FileCheck,
            title: t('features.customsCompliance.title'),
            description: t('features.customsCompliance.description'),
        },
        {
            icon: BarChart3,
            title: t('features.analyticsReporting.title'),
            description: t('features.analyticsReporting.description'),
        },
        {
            icon: Shield,
            title: t('features.security.title'),
            description: t('features.security.description'),
        },
        {
            icon: Headphones,
            title: t('features.support.title'),
            description: t('features.support.description'),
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
