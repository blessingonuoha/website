'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Clock } from 'lucide-react';
import { SectionBackground } from '@/components/ui/section-background';

export function ContactInfo() {
    const t = useTranslations('ContactUs');

    const contactItems = [
        {
            icon: MapPin,
            title: t('info.title'),
            content: t('info.address'),
            link: null,
        },
        {
            icon: Phone,
            title: t('info.callUs'),
            content: (
                <div className='flex flex-col space-y-1'>
                    <a href='tel:+237675840531' className='hover:text-primary transition-colors'>
                        {t('info.phone1')}
                    </a>
                    <a href='tel:+237673352736' className='hover:text-primary transition-colors'>
                        {t('info.phone2')}
                    </a>
                </div>
            ),
            link: null,
        },
        {
            icon: Clock,
            title: t('info.workingHours'),
            content: (
                <div className='flex flex-col space-y-1'>
                    <span>{t('info.hours')}</span>
                    <span>{t('info.closed')}</span>
                </div>
            ),
            link: null,
        },
    ];

    return (
        <section className='relative py-20 lg:py-32 overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12'>
                    {contactItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className='text-center'
                            >
                                <div className='flex justify-center mb-4'>
                                    <div className='p-4 rounded-full bg-primary/10 border border-primary/20'>
                                        <Icon className='h-8 w-8 text-primary' />
                                    </div>
                                </div>
                                <h3 className='text-xl font-semibold mb-3 text-black'>{item.title}</h3>
                                <div className='text-black'>{typeof item.content === 'string' ? <p>{item.content}</p> : item.content}</div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
