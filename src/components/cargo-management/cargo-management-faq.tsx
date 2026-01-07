'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

export function CargoManagementFAQ() {
    const t = useTranslations('CargoManagementPage');

    const faqs = [
        {
            question: t('faq.trackingAccuracy.question'),
            answer: t('faq.trackingAccuracy.answer'),
        },
        {
            question: t('faq.integration.question'),
            answer: t('faq.integration.answer'),
        },
        {
            question: t('faq.customsCompliance.question'),
            answer: t('faq.customsCompliance.answer'),
        },
        {
            question: t('faq.dataSecurity.question'),
            answer: t('faq.dataSecurity.answer'),
        },
        {
            question: t('faq.scalability.question'),
            answer: t('faq.scalability.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
