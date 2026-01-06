'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Shield, Car, AlertCircle, Building2 } from 'lucide-react';
import { StyledCard } from '../ui/styled-card';

export function DronesUseCases() {
    const t = useTranslations('DronesPage');

    const useCases = [
        {
            id: 'border-patrol',
            icon: Shield,
            title: t('useCases.borderPatrol.title'),
            description: t('useCases.borderPatrol.description'),
        },
        {
            id: 'traffic-surveillance',
            icon: Car,
            title: t('useCases.trafficSurveillance.title'),
            description: t('useCases.trafficSurveillance.description'),
        },
        {
            id: 'emergency-response',
            icon: AlertCircle,
            title: t('useCases.emergencyResponse.title'),
            description: t('useCases.emergencyResponse.description'),
        },
        {
            id: 'private-security',
            icon: Building2,
            title: t('useCases.privateSecurity.title'),
            description: t('useCases.privateSecurity.description'),
        },
    ];

    return (
        <section className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('useCases.title')}</h2>
                </motion.div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8'>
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
