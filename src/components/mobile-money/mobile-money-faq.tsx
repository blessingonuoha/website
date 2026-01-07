'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

export function MobileMoneyFAQ() {
    const t = useTranslations('MobileMoneyPage');

    const faqs = [
        {
            question: t('faq.security.question'),
            answer: t('faq.security.answer'),
        },
        {
            question: t('faq.networkCompatibility.question'),
            answer: t('faq.networkCompatibility.answer'),
        },
        {
            question: t('faq.agentNetwork.question'),
            answer: t('faq.agentNetwork.answer'),
        },
        {
            question: t('faq.integration.question'),
            answer: t('faq.integration.answer'),
        },
        {
            question: t('faq.transactionFees.question'),
            answer: t('faq.transactionFees.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
