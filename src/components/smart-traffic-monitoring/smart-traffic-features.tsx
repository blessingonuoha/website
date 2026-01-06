'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Radio, Settings, Network, Cpu } from 'lucide-react';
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

export function SmartTrafficFeatures() {
    const t = useTranslations('SmartTrafficPage');

    const sections = [
        {
            id: 'das-introduction',
            title: t('sections.dasIntroduction.title'),
            description: t('sections.dasIntroduction.description'),
        },
        {
            id: 'traffic-analytics',
            title: t('sections.trafficAnalytics.title'),
            description: t('sections.trafficAnalytics.description'),
        },
    ];

    const features = [
        {
            icon: Radio,
            title: t('features.virtualSensing.title'),
            description: t('features.virtualSensing.description'),
        },
        {
            icon: Settings,
            title: t('features.softwareDefined.title'),
            description: t('features.softwareDefined.description'),
        },
        {
            icon: Network,
            title: t('features.denseCoverage.title'),
            description: t('features.denseCoverage.description'),
        },
        {
            icon: Cpu,
            title: t('features.realTimeProcessing.title'),
            description: t('features.realTimeProcessing.description'),
        },
    ];

    return (
        <div className='py-20 lg:py-32'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Main Sections */}
                <motion.div
                    variants={containerVariants}
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true }}
                    className='space-y-16 mb-20'
                >
                    {sections.map((section) => (
                        <motion.div key={section.id} variants={itemVariants} className='max-w-4xl mx-auto'>
                            <h2 className='text-3xl sm:text-4xl font-bold mb-6'>{section.title}</h2>
                            <p className='text-lg text-muted-foreground leading-relaxed'>{section.description}</p>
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
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>{t('features.title')}</h2>
                </motion.div>

                <div className='relative overflow-hidden rounded-lg'>
                    <motion.div
                        variants={containerVariants}
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true }}
                        className='grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 relative z-10 p-6'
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

