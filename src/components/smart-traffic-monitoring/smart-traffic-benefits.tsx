'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Map, Clock, Infinity } from 'lucide-react';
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

export function SmartTrafficBenefits() {
    const t = useTranslations('SmartTrafficPage');

    const benefits = [
        {
            icon: Map,
            title: t('benefits.denseSpatial.title'),
            description: t('benefits.denseSpatial.description'),
        },
        {
            icon: Clock,
            title: t('benefits.realTimeData.title'),
            description: t('benefits.realTimeData.description'),
        },
        {
            icon: Infinity,
            title: t('benefits.operationalLongevity.title'),
            description: t('benefits.operationalLongevity.description'),
        },
    ];

    return (
        <section className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('benefits.title')}</h2>
                    <p className='text-lg text-white/80 max-w-3xl mx-auto'>{t('benefits.subtitle')}</p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true }}
                    className='grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8'
                >
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <motion.div key={index} variants={itemVariants}>
                                <StyledCard icon={Icon} title={benefit.title} description={benefit.description} />
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
