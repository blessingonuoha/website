'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';

export function CTASection() {
    const t = useTranslations('cta');
    const router = useRouter();

    const scrollToContact = () => {
        router.push('/');
        setTimeout(() => {
            const element = document.querySelector('#contact');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    };

    return (
        <section className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='max-w-3xl mx-auto text-center'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white'>{t('title')}</h2>
                    <p className='text-lg text-white/80 mb-8 leading-relaxed'>{t('description')}</p>
                    <Button size='lg' onClick={scrollToContact} className='text-lg px-8 py-6 h-auto'>
                        {t('button')}
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
