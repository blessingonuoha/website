'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Package, ShoppingCart, Wallet, Users } from 'lucide-react';
import { SectionBackground } from '@/components/ui/section-background';
import { Link } from '@/i18n/routing';

export function SoftwareSection() {
    const t = useTranslations('Software');

    const softwareSolutions = [
        {
            id: 'cargo-parcel',
            icon: Package,
            title: t('cargoParcelManagement.title'),
            description: t('cargoParcelManagement.description'),
            image: '/cargo-hero1.jpg',
            link: '/cargo-management',
        },
        {
            id: 'ecommerce',
            icon: ShoppingCart,
            title: t('eCommerce.title'),
            description: t('eCommerce.description'),
            bgImg: '/ecommerce-feature.jpg',
            link: '/e-commerce',
        },
        {
            id: 'mobile-money',
            icon: Wallet,
            title: t('mobileMoney.title'),
            description: t('mobileMoney.description'),
            bgImg: '/mobile-money-feature.jpg',
            link: '/mobile-money',
        },
        {
            id: 'staff-management',
            icon: Users,
            title: t('staffPersonnelManagement.title'),
            description: t('staffPersonnelManagement.description'),
            bgImg: '/staff-feature.jpg',
            link: '/staff-management',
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
                                <Link href={solution.link} className='block h-full'>
                                    <Card
                                        className='h-full border-0 overflow-hidden relative group cursor-pointer'
                                        style={{
                                            backgroundImage: `url(${solution.image || solution.bgImg})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                        }}
                                    >
                                        <div className='absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-300' />
                                        <CardHeader className='relative z-10'>
                                            <div className='p-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg w-fit mb-4'>
                                                <Icon className='h-8 w-8 text-white' />
                                            </div>
                                            <CardTitle className='text-xl text-white'>{solution.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent className='relative z-10'>
                                            <CardDescription className='text-sm leading-relaxed text-gray-200'>{solution.description}</CardDescription>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
