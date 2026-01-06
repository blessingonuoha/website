'use client';

import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTranslations } from 'next-intl';
import { SectionBackground } from '@/components/ui/section-background';

export function SmartTrafficFAQ() {
    const t = useTranslations('SmartTrafficPage');

    const faqs = [
        {
            question: t('faq.howDasWorks.question'),
            answer: t('faq.howDasWorks.answer'),
        },
        {
            question: t('faq.existingInfrastructure.question'),
            answer: t('faq.existingInfrastructure.answer'),
        },
        {
            question: t('faq.vehicleClassification.question'),
            answer: t('faq.vehicleClassification.answer'),
        },
        {
            question: t('faq.weatherConditions.question'),
            answer: t('faq.weatherConditions.answer'),
        },
        {
            question: t('faq.dataAnalytics.question'),
            answer: t('faq.dataAnalytics.answer'),
        },
    ];

    return (
        <section className='relative py-20 lg:py-32 bg-background overflow-hidden'>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('faq.title')}</h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className='max-w-3xl mx-auto'
                >
                    <Accordion type='multiple' className='w-full'>
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`} className=''>
                                <AccordionTrigger className='text-left text-lg font-semibold text-white hover:text-white/60 transition-colors duration-300 no-underline hover:no-underline py-10'>
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className='leading-relaxed text-white/60'>{faq.answer}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    );
}

