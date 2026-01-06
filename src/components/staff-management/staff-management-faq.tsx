'use client';

import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTranslations } from 'next-intl';
import { SectionBackground } from '@/components/ui/section-background';

export function StaffManagementFAQ() {
    const t = useTranslations('StaffPersonnelPage');

    const faqs = [
        {
            question: t('faq.integration.question'),
            answer: t('faq.integration.answer'),
        },
        {
            question: t('faq.dataSecurity.question'),
            answer: t('faq.dataSecurity.answer'),
        },
        {
            question: t('faq.scalability.question'),
            answer: t('faq.scalability.answer'),
        },
        {
            question: t('faq.customization.question'),
            answer: t('faq.customization.answer'),
        },
        {
            question: t('faq.support.question'),
            answer: t('faq.support.answer'),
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
                                <AccordionContent className=' leading-relaxed text-white/60 '>{faq.answer}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    );
}

