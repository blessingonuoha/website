'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import { Quote } from 'lucide-react';
import { SectionBackground } from '@/components/ui/section-background';
import Image from 'next/image';

export function Testimonials() {
    const t = useTranslations('Testimonials');

    const testimonials = [
        {
            quote: t('testimonial1.quote'),
            author: t('testimonial1.author'),
            // image: t('testimonial1.image'),
            role: t('testimonial1.role'),
        },
        {
            quote: t('testimonial2.quote'),
            author: t('testimonial2.author'),
            // image: t('testimonial2.image'),
            role: t('testimonial2.role'),
        },
        {
            quote: t('testimonial3.quote'),
            author: t('testimonial3.author'),
            // image: t('testimonial3.image'),
            role: t('testimonial3.role'),
        },
    ];

    return (
        <section className='relative py-20 lg:py-32 overflow-hidden'>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('title')}</h2>
                </motion.div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8'>
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Card className='h-full transition-all duration-300 border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20'>
                                <CardContent className='p-6'>
                                    <Quote className='h-8 w-8 text-white mb-4' />
                                    <p className='text-gray-300 mb-6 leading-relaxed italic'>"{testimonial.quote}"</p>
                                    <div>
                                        {/* <div>
                                        <Image src={testimonial.image} alt={testimonial.author} width={40} height={40} className='rounded-full' />
                                      </div> */}
                                        <div>
                                            <p className='font-semibold text-white'>{testimonial.author}</p>
                                            <p className='text-sm text-gray-400'>{testimonial.role}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
