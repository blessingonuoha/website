'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Drone } from 'lucide-react';
import { SectionBackground } from '@/components/ui/section-background';
import Image from 'next/image';

export function DronesHero() {
    const t = useTranslations('DronesPage');

    return (
        <section className='relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 pt-20'>
            <div className='absolute inset-0 z-0'>
                <Image src='/drone-hero.jpeg' alt='Drone Hero Background' fill className='object-cover' priority />
            </div>

            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <div className='text-center max-w-4xl mx-auto'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className='flex justify-center mb-6'
                    >
                        <div className='p-4 bg-primary rounded-2xl'>
                            <Drone className='h-16 w-16 text-white' />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight'
                    >
                        <span className='bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-white'>{t('hero.title')}</span>
                    </motion.h1>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className='text-xl sm:text-2xl md:text-3xl text-white mb-8 font-medium'
                    >
                        {t('hero.subtitle')}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className='text-lg sm:text-xl text-white max-w-3xl mx-auto leading-relaxed'
                    >
                        {t('hero.description')}
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
