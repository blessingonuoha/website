'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

export function ECommerceFAQ() {
    const t = useTranslations('ECommercePage');

    const faqs = [
        {
            question: t('faq.paymentMethods.question'),
            answer: t('faq.paymentMethods.answer'),
        },
        {
            question: t('faq.vendorOnboarding.question'),
            answer: t('faq.vendorOnboarding.answer'),
        },
        {
            question: t('faq.scalability.question'),
            answer: t('faq.scalability.answer'),
        },
        {
            question: t('faq.integration.question'),
            answer: t('faq.integration.answer'),
        },
        {
            question: t('faq.customization.question'),
            answer: t('faq.customization.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
