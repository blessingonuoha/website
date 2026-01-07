'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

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

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
