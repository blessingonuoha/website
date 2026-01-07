'use client';

import { useTranslations } from 'next-intl';
import { FAQSection, FAQ } from '@/components/ui/faq-section';

export function TurnstileGateFAQ() {
    const t = useTranslations('TurnstileGatePage');

    const faqs: FAQ[] = [
        {
            question: t('faq.installation.question'),
            answer: t('faq.installation.answer'),
        },
        {
            question: t('faq.accessMethods.question'),
            answer: t('faq.accessMethods.answer'),
        },
        {
            question: t('faq.outdoorInstallation.question'),
            answer: t('faq.outdoorInstallation.answer'),
        },
        {
            question: t('faq.maintenance.question'),
            answer: t('faq.maintenance.answer'),
        },
        {
            question: t('faq.integration.question'),
            answer: t('faq.integration.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
