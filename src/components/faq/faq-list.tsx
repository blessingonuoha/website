'use client';

import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useTranslations } from 'next-intl';

export function FAQList() {
    const t = useTranslations('FAQ');

    const faqs = [
        {
            question: t('questions.productsListed.question'),
            answer: t('questions.productsListed.answer'),
        },
        {
            question: t('questions.industries.question'),
            answer: t('questions.industries.answer'),
        },
        {
            question: t('questions.iotUnique.question'),
            answer: t('questions.iotUnique.answer'),
        },
        {
            question: t('questions.orderQuote.question'),
            answer: t('questions.orderQuote.answer'),
        },
        {
            question: t('questions.customDevelopment.question'),
            answer: t('questions.customDevelopment.answer'),
        },
        {
            question: t('questions.cybersecurity.question'),
            answer: t('questions.cybersecurity.answer'),
        },
        {
            question: t('questions.technicalSupport.question'),
            answer: t('questions.technicalSupport.answer'),
        },
        {
            question: t('questions.companyMission.question'),
            answer: t('questions.companyMission.answer'),
        },
        {
            question: t('questions.manufacturing.question'),
            answer: t('questions.manufacturing.answer'),
        },
        {
            question: t('questions.trainingSupport.question'),
            answer: t('questions.trainingSupport.answer'),
        },
        {
            question: t('questions.customization.question'),
            answer: t('questions.customization.answer'),
        },
        {
            question: t('questions.partnerships.question'),
            answer: t('questions.partnerships.answer'),
        },
    ];

    return (
        <section className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className='max-w-4xl mx-auto'
                >
                    <Accordion type='single' collapsible className='w-full'>
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className='text-left text-lg font-semibold text-white py-8'>{faq.question}</AccordionTrigger>
                                <AccordionContent className='text-white/80 leading-relaxed'>{faq.answer}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    );
}
