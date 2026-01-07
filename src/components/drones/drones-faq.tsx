'use client';

import { useTranslations } from 'next-intl';
import { FAQSection } from '../ui/faq-section';

export function DronesFAQ() {
    const t = useTranslations('DronesPage');

    const faqs = [
        {
            question: t('faq.videoFeeds.question'),
            answer: t('faq.videoFeeds.answer'),
        },
        {
            question: t('faq.softwareFeatures.question'),
            answer: t('faq.softwareFeatures.answer'),
        },
        {
            question: t('faq.nightWeather.question'),
            answer: t('faq.nightWeather.answer'),
        },
        {
            question: t('faq.regulatoryApproval.question'),
            answer: t('faq.regulatoryApproval.answer'),
        },
        {
            question: t('faq.flightTime.question'),
            answer: t('faq.flightTime.answer'),
        },
    ];

    return <FAQSection title={t('faq.title')} faqs={faqs} />;
}
