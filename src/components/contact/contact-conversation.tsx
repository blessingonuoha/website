'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ContactForm } from '@/components/contact-form';
import { Phone } from 'lucide-react';

export function ContactConversation() {
    const t = useTranslations('ContactUs');

    return (
        <>
            <section className='relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-muted/20'>
                <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className='max-w-4xl mx-auto text-center mb-12'
                    >
                        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground'>{t('conversation.title')}</h2>
                        <p className='text-lg text-muted-foreground mb-6 leading-relaxed'>{t('conversation.description')}</p>
                        <div className=' mb-4'>
                            <p className='text-lg font-semibold text-foreground'>{t('conversation.expertSupport')}</p>
                            <br />
                            <a
                                href='tel:+237675840531'
                                className='flex items-center justify-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold text-center'
                            >
                                <Phone className='h-5 w-5' />
                                <span>+237 675840531</span>
                            </a>
                        </div>
                        <p className='text-muted-foreground'>{t('conversation.quickResponse')}</p>
                    </motion.div>
                </div>
            </section>
            <ContactForm />
        </>
    );
}
