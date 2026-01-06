'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageSlideshow } from '@/components/ui/image-slideshow';
import { SectionBackground } from '@/components/ui/section-background';

export function Hero() {
    const t = useTranslations('Hero');

    const images = [
        {
            src: '/product-images/drone4.jpg',
            alt: 'Drone',
            title: t('images.drone.title'),
            description: t('images.drone.description'),
        },
        {
            src: '/product-images/drone1.jpg',
            alt: 'Drone',
            title: t('images.drone.title'),
            description: t('images.drone.description'),
        },
        {
            src: '/product-images/robot1.jpg',
            alt: 'Robot',
            title: t('images.robot.title'),
            description: t('images.robot.description'),
        },
        {
            src: '/product-images/car-gps1.jpg',
            alt: 'Car GPS Tracker',
            title: t('images.carGPSTracker.title'),
            description: t('images.carGPSTracker.description'),
        },
        {
            src: '/product-images/SMVI1-cropped.png',
            alt: 'Smart Monitoring Vest',
            title: t('images.smartAthleteVest.title'),
            description: t('images.smartAthleteVest.description'),
        },
        {
            src: '/product-images/SMVI2.png',
            alt: 'Smart Monitoring Vest',
            title: t('images.smartAthleteVest.title'),
            description: t('images.smartAthleteVest.description'),
        },
        {
            src: '/product-images/wireless-technology-payment.jpg',
            alt: 'Wireless Technology Payment',
            title: t('images.wirelessTechnologyPayment.title'),
            description: t('images.wirelessTechnologyPayment.description'),
        },
        {
            src: '/product-images/turnstile-gate5.jpg',
            alt: 'Turnstile Gate',
            title: t('images.turnstileGate.title'),
            description: t('images.turnstileGate.description'),
        },
        {
            src: '/product-images/turnstile-gate6.jpeg',
            alt: 'Turnstile Gate',
            title: t('images.turnstileGate.title'),
            description: t('images.turnstileGate.description'),
        },
        {
            src: '/product-images/access-control-system1.jpg',
            alt: 'Access Control System',
            title: t('images.accessControlSystem.title'),
            description: t('images.accessControlSystem.description'),
        },
        {
            src: '/product-images/smart-rc-car.jpeg',
            alt: 'Smart RC Car',
            title: t('images.smartRCCar.title'),
            description: t('images.smartRCCar.description'),
        },
        {
            src: '/product-images/child-making-robot-close-up.jpg',
            alt: 'Smart RC Car',
            title: t('images.smartRCCar.title'),
            description: t('images.smartRCCar.description'),
        },
    ];

    const scrollToContact = () => {
        const element = document.querySelector('#contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section className='relative min-h-screen flex items-center justify-center overflow-hidden pt-20'>
            <SectionBackground />

            {/* Content Container */}
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full'>
                <div className='flex flex-col lg:flex-row items-center lg:items-center justify-between h-full min-h-[calc(100vh-5rem)] gap-12 lg:gap-8'>
                    {/* Left Content */}
                    <div className='text-center mt-20 lg:text-left max-w-4xl mx-auto lg:mx-0 flex-1 relative z-20'>
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                            className='group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shadow-primary/10 mb-6 lg:mb-8 transition-all duration-300 hover:bg-white/15 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/20 cursor-default'
                        >
                            <Sparkles className='h-4 w-4 text-orange-500 group-hover:rotate-12 transition-transform duration-200' />
                            <span className='text-sm font-semibold text-white  transition-colors duration-200'>{t('subtitle')}</span>
                        </motion.div>

                        {/* Main Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 leading-[1.1] tracking-tight'
                        >
                            <span className='block bg-gradient-to-r from-white via-white to-blue-400/80 bg-clip-text text-transparent'>
                                {t('title').split(' ').slice(0, 2).join(' ')}
                            </span>
                            <span className='block bg-gradient-to-r from-blue-400 via-orange-400 to-orange-400 bg-clip-text text-transparent'>
                                {t('title').split(' ').slice(2).join(' ')}
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className='text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 max-w-2xl mx-auto lg:mx-0 leading-relaxed'
                        >
                            {t('description')}
                        </motion.p>

                        {/* CTA Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className='flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4'
                        >
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', stiffness: 400, damping: 17 }}>
                                <Button
                                    size='lg'
                                    onClick={scrollToContact}
                                    className='group text-lg px-12 py-4 h-auto bg-transparent border border-white/20 text-white rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 font-semibold'
                                >
                                    {t('cta')}
                                    <ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform' />
                                </Button>
                            </motion.div>
                        </motion.div>
                    </div>

                    <div className='shrink-0 lg:self-center flex flex-col items-center justify-center gap-8 relative z-10 h-[70vh] lg:h-[80vh] w-full lg:w-auto'>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            transition={{ duration: 1, delay: 0.4 }}
                        >
                            <ImageSlideshow images={images} />
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className='absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-0' />
        </section>
    );
}
