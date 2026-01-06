'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Video, Thermometer, Eye, Navigation } from 'lucide-react';
import { SectionBackground } from '@/components/ui/section-background';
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

export function DronesFeatures() {
    const t = useTranslations('DronesPage');

    const sections = [
        {
            id: 'advanced-monitoring',
            title: t('sections.advancedMonitoring.title'),
            description: t('sections.advancedMonitoring.description'),
        },
        {
            id: 'rapid-response',
            title: t('sections.rapidResponse.title'),
            description: t('sections.rapidResponse.description'),
        },
        {
            id: 'continuous-security',
            title: t('sections.continuousSecurity.title'),
            description: t('sections.continuousSecurity.description'),
        },
        {
            id: 'safety-risk',
            title: t('sections.safetyRisk.title'),
            description: t('sections.safetyRisk.description'),
        },
    ];

    const features = [
        {
            icon: Video,
            title: t('features.hdVideo.title'),
            description: t('features.hdVideo.description'),
        },
        {
            icon: Thermometer,
            title: t('features.thermalImaging.title'),
            description: t('features.thermalImaging.description'),
        },
        {
            icon: Eye,
            title: t('features.objectRecognition.title'),
            description: t('features.objectRecognition.description'),
        },
        {
            icon: Navigation,
            title: t('features.gpsStabilization.title'),
            description: t('features.gpsStabilization.description'),
        },
    ];

    return (
        <div className='py-20 lg:py-32 relative'>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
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
                <div className='relative'>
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
        </div>
    );
}
