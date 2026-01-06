'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Package, ShoppingCart, Wallet, Users } from 'lucide-react';
import { SectionBackground } from '@/components/ui/section-background';

export function SoftwareSection() {
    const t = useTranslations('Software');

    const softwareSolutions = [
        {
            id: 'cargo-parcel',
            icon: Package,
            title: t('cargoParcelManagement.title'),
            description: t('cargoParcelManagement.description'),
        },
        {
            id: 'ecommerce',
            icon: ShoppingCart,
            title: t('eCommerce.title'),
            description: t('eCommerce.description'),
        },
        {
            id: 'mobile-money',
            icon: Wallet,
            title: t('mobileMoney.title'),
            description: t('mobileMoney.description'),
        },
        {
            id: 'staff-management',
            icon: Users,
            title: t('staffPersonnelManagement.title'),
            description: t('staffPersonnelManagement.description'),
        },
    ];

    return (
        <section id='software' className='relative py-20 lg:py-32 overflow-hidden'>
            <SectionBackground />

            {/* Content Container */}
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('title')}</h2>
                    <p className='text-lg text-gray-300 max-w-3xl mx-auto'>{t('description')}</p>
                </motion.div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {softwareSolutions.map((solution, index) => {
                        const Icon = solution.icon;
                        return (
                            <motion.div
                                key={solution.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className='h-full hover:shadow-lg transition-all duration-300 border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20'>
                                    <CardHeader>
                                        <div className='p-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg w-fit mb-4'>
                                            <Icon className='h-8 w-8 text-white' />
                                        </div>
                                        <CardTitle className='text-xl text-white'>{solution.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className='text-sm leading-relaxed text-gray-300'>{solution.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
