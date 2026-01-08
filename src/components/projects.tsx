'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Car, CarFront, Home } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';

export function Projects() {
    const t = useTranslations('Projects');

    const projects = [
        {
            id: 'smart-driving',
            icon: Car,
            title: t('smartDriving.title'),
            description: t('smartDriving.description'),
            image: '/smart-driving.jpg',
        },
        {
            id: 'smart-rc-car',
            icon: CarFront,
            title: t('smartRcCar.title'),
            description: t('smartRcCar.description'),
            image: '/product-images/robot-style-car-with-joystick.jpg',
        },
        {
            id: 'smart-home',
            icon: Home,
            title: t('smartHome.title'),
            description: t('smartHome.description'),
            image: '/smart-home.jpg',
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
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('title')}</h2>
                    <p className='text-lg text-white/80 max-w-2xl mx-auto'>{t('subtitle')}</p>
                </motion.div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8'>
                    {projects.map((project, index) => {
                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <StyledCard
                                    className='pt-0!'
                                    icon={project.icon}
                                    title={project.title}
                                    description={project.description}
                                    imageSrc={project.image}
                                />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
