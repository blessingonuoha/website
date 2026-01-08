'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Clock } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';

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
                    <a href='tel:+234 816 843 4225' className='text-white/80 hover:text-white transition-colors'>
                        {t('info.phone1')}
                    </a>
                    <a href='tel:+237 673 352 736' className='text-white/80 hover:text-white transition-colors'>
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
                    <span className='text-white/80'>{t('info.hours')}</span>
                    <span className='text-white/80'>{t('info.closed')}</span>
                </div>
            ),
            link: null,
        },
    ];

    return (
        <section className='relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12'>
                    {contactItems.map((item, index) => {
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <StyledCard icon={item.icon} title={item.title} description={typeof item.content === 'string' ? item.content : ''}>
                                    {typeof item.content !== 'string' ? item.content : null}
                                </StyledCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
