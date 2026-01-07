'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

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
        <section className='bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <FAQSection faqs={faqs} />
        </section>
    );
}
