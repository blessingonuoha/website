'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Drone, Shirt, Shield, TrafficCone } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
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

export function TechnologySection() {
    const t = useTranslations('Technology');

    const technologies = [
        {
            id: 'surveillance-drones',
            icon: Drone,
            title: t('surveillanceDrones.title'),
            description: t('surveillanceDrones.description'),
            image: '/product-images/drone1.jpg',
        },
        {
            id: 'smart-athlete-vest',
            icon: Shirt,
            title: t('smartAthleteVest.title'),
            description: t('smartAthleteVest.description'),
            image: '/product-images/smart-athlete-vest.jpg',
        },
        {
            id: 'access-control',
            icon: Shield,
            title: t('accessControl.title'),
            description: t('accessControl.description'),
            image: '/product-images/access-control.jpg',
        },
        {
            id: 'smart-traffic-monitoring',
            icon: TrafficCone,
            title: t('smartTrafficMonitoring.title'),
            description: t('smartTrafficMonitoring.description'),
            image: '/product-images/smart-traffic-monitoring.jpg',
        },
    ];

    return (
        <section id='hardware' className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('title')}</h2>
                    <p className='text-lg text-white/80 max-w-2xl mx-auto'>{t('subtitle')}</p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial='hidden'
                    whileInView='visible'
                    viewport={{ once: true }}
                    className='grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10'
                >
                    {technologies.map((tech, index) => {
                        return (
                            <motion.div
                                key={tech.id}
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.02 }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                                className='perspective-1000'
                            >
                                <StyledCard icon={tech.icon} title={tech.title} description={tech.description} />
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
