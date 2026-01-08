'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export function WhyChooseUs() {
    const t = useTranslations('WhyChooseUs');

    const features = [t('features.leadership'), t('features.agile'), t('features.partnerships'), t('features.innovation'), t('features.services')];

    return (
        <section id='about' className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white'>{t('title')}</h2>
                        <p className='text-lg text-white/80 mb-8 leading-relaxed'>{t('description')}</p>
                        <ul className='space-y-4'>
                            {features.map((feature, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className='flex items-start space-x-3'
                                >
                                    <CheckCircle2 className='h-6 w-6 text-white flex-shrink-0 mt-0.5' />
                                    <span className='text-base text-white'>{feature}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className='relative'
                    >
                        <div className='aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-8 flex items-center justify-center'>
                            <Image
                                src='/black-person-working-on-robot.jpeg'
                                alt='Why Choose Us'
                                width={500}
                                height={500}
                                className='w-full h-full object-cover rounded-2xl'
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
