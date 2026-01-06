'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export function AboutContent() {
    const t = useTranslations('AboutUs');

    return (
        <section className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='max-w-4xl mx-auto space-y-12'>
                    {/* Main Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className='prose prose-lg max-w-none'
                    >
                        <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white'>{t('content.title')}</h2>
                        <div className='space-y-6 text-lg text-white/80 leading-relaxed'>
                            <p>{t('content.paragraph1')}</p>
                            <p>{t('content.paragraph2')}</p>
                            <p>{t('content.paragraph3')}</p>
                        </div>
                    </motion.div>

                    {/* What We Do Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className='text-2xl sm:text-3xl font-bold mb-6 text-white'>{t('whatWeDo.title')}</h3>
                        <div className='space-y-4 text-lg text-white/80 leading-relaxed'>
                            <p>{t('whatWeDo.description')}</p>
                        </div>
                    </motion.div>

                    {/* Our Approach Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <h3 className='text-2xl sm:text-3xl font-bold mb-6 text-white'>{t('ourApproach.title')}</h3>
                        <div className='space-y-4 text-lg text-white/80 leading-relaxed'>
                            <p>{t('ourApproach.description')}</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
