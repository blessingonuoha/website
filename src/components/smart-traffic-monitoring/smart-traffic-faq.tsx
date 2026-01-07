'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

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

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
