'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Cylinder, Shield, Zap, Server, Waves } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';

export function SmartTrafficUseCases() {
    const t = useTranslations('SmartTrafficPage');

    const useCases = [
        {
            id: 'pipeline-monitoring',
            icon: Cylinder,
            title: t('useCases.pipelineMonitoring.title'),
            description: t('useCases.pipelineMonitoring.description'),
        },
        {
            id: 'perimeter-intrusion',
            icon: Shield,
            title: t('useCases.perimeterIntrusion.title'),
            description: t('useCases.perimeterIntrusion.description'),
        },
        {
            id: 'power-cable',
            icon: Zap,
            title: t('useCases.powerCable.title'),
            description: t('useCases.powerCable.description'),
        },
        {
            id: 'data-center',
            icon: Server,
            title: t('useCases.dataCenter.title'),
            description: t('useCases.dataCenter.description'),
        },
        {
            id: 'underwater',
            icon: Waves,
            title: t('useCases.underwater.title'),
            description: t('useCases.underwater.description'),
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
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('useCases.title')}</h2>
                    <p className='text-lg text-white/80 max-w-3xl mx-auto'>{t('useCases.subtitle')}</p>
                </motion.div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>
                    {useCases.map((useCase, index) => {
                        const Icon = useCase.icon;
                        return (
                            <motion.div
                                key={useCase.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <StyledCard icon={Icon} title={useCase.title} description={useCase.description} />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
