'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

export function AccessControlFAQ() {
    const t = useTranslations('AccessControlPage');

    const faqs = [
        {
            question: t('faq.powerOutage.question'),
            answer: t('faq.powerOutage.answer'),
        },
        {
            question: t('faq.schedulesPermissions.question'),
            answer: t('faq.schedulesPermissions.answer'),
        },
        {
            question: t('faq.integration.question'),
            answer: t('faq.integration.answer'),
        },
        {
            question: t('faq.reportingAnalytics.question'),
            answer: t('faq.reportingAnalytics.answer'),
        },
        {
            question: t('faq.accessPoints.question'),
            answer: t('faq.accessPoints.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
