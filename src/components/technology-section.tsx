'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Drone, Shirt, Shield, TrafficCone, DoorOpen } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';
import { Link } from '@/i18n/routing';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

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
            image: '/drone-680x669.jpg',
            link: '/drones',
        },
        {
            id: 'smart-athlete-vest',
            icon: Shirt,
            title: t('smartAthleteVest.title'),
            description: t('smartAthleteVest.description'),
            image: '/smart-vest-1.jpg',
            link: '/smart-vest',
        },
        {
            id: 'access-control',
            icon: Shield,
            title: t('accessControl.title'),
            description: t('accessControl.description'),
            image: '/access-680x669.jpg',
            link: '/access-control',
        },
        {
            id: 'smart-traffic-monitoring',
            icon: TrafficCone,
            title: t('smartTrafficMonitoring.title'),
            description: t('smartTrafficMonitoring.description'),
            image: '/traffic-monitoring-680x669.jpg',
            link: '/smart-traffic-monitoring',
        },
        {
            id: 'turnstile-gate',
            icon: DoorOpen,
            title: t('turnstileGate.title'),
            description: t('turnstileGate.description'),
            image: '/product-images/turnstile-gate1.jpg',
            link: '/turnstile-gate',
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

                {/* Carousel for All Screen Sizes */}
                <Carousel
                    // opts={{
                    //     align: 'start',
                    //     loop: true,
                    // }}
                    // plugins={[
                    //     Autoplay({
                    //         delay: 3000,
                    //         stopOnInteraction: true,
                    //     }),
                    // ]}
                    className='w-full'
                >
                    <CarouselContent>
                        {technologies.map((tech) => (
                            <CarouselItem key={tech.id} className='md:basis-1/2 lg:basis-1/3 xl:basis-1/4'>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6 }}
                                    className='h-full'
                                >
                                    <Link href={tech.link} className='block h-full'>
                                        <StyledCard
                                            className='pt-0!'
                                            icon={tech.icon}
                                            title={tech.title}
                                            description={tech.description}
                                            imageSrc={tech.image}
                                        />
                                    </Link>
                                </motion.div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className='left-2 lg:left-4' />
                    <CarouselNext className='right-2 lg:right-4' />
                </Carousel>
            </div>
        </section>
    );
}
