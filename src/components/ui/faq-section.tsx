'use client';

import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SectionBackground } from '@/components/ui/section-background';

export interface FAQ {
    question: string;
    answer: string;
}

interface FAQSectionProps {
    title?: string;
    faqs: FAQ[];
    className?: string;
    titleClassName?: string;
    accordionClassName?: string;
    maxWidth?: string;
}

export function FAQSection({
    title = '',
    faqs,
    className = 'relative py-20 lg:py-32 bg-background overflow-hidden',
    titleClassName = 'text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white',
    accordionClassName = 'w-full',
    maxWidth = 'max-w-3xl',
}: FAQSectionProps) {
    return (
        <section className={className}>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    {title && <h2 className={titleClassName}>{title}</h2>}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`${maxWidth} mx-auto`}
                >
                    <Accordion type='single' collapsible className={accordionClassName}>
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`} className=''>
                                <AccordionTrigger className='text-left text-lg font-semibold text-white hover:text-white/60 transition-colors duration-300 no-underline hover:no-underline py-10'>
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className='leading-relaxed text-white/60'>{faq.answer}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    );
}
