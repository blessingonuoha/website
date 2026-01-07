'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

export function SmartVestFAQ() {
    const t = useTranslations('SmartVestPage');

    const faqs = [
        {
            question: t('faq.batteryLife.question'),
            answer: t('faq.batteryLife.answer'),
        },
        {
            question: t('faq.dataCollection.question'),
            answer: t('faq.dataCollection.answer'),
        },
        {
            question: t('faq.waterproof.question'),
            answer: t('faq.waterproof.answer'),
        },
        {
            question: t('faq.dataSecurity.question'),
            answer: t('faq.dataSecurity.answer'),
        },
        {
            question: t('faq.sizes.question'),
            answer: t('faq.sizes.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
