'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Heart, TrendingUp, Navigation, Shield, Activity, MapPin, Zap, Brain } from 'lucide-react';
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

export function SmartVestFeatures() {
    const t = useTranslations('SmartVestPage');

    const sections = [
        {
            id: 'biometric-monitoring',
            title: t('sections.biometricMonitoring.title'),
            description: t('sections.biometricMonitoring.description'),
        },
        {
            id: 'workload-insights',
            title: t('sections.workloadInsights.title'),
            description: t('sections.workloadInsights.description'),
        },
        {
            id: 'situational-awareness',
            title: t('sections.situationalAwareness.title'),
            description: t('sections.situationalAwareness.description'),
        },
        {
            id: 'wellness-monitoring',
            title: t('sections.wellnessMonitoring.title'),
            description: t('sections.wellnessMonitoring.description'),
        },
    ];

    const features = [
        {
            icon: Activity,
            title: t('features.realTimeBiometric.title'),
            description: t('features.realTimeBiometric.description'),
        },
        {
            icon: MapPin,
            title: t('features.gpsTracking.title'),
            description: t('features.gpsTracking.description'),
        },
        {
            icon: Zap,
            title: t('features.impactMeasurement.title'),
            description: t('features.impactMeasurement.description'),
        },
        {
            icon: Brain,
            title: t('features.machineLearning.title'),
            description: t('features.machineLearning.description'),
        },
    ];

    return (
        <div className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900'>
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
