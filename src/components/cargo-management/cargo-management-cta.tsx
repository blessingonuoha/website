'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';

export function CargoManagementCTA() {
    const t = useTranslations('CargoManagementPage');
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
        <section className='py-20 lg:py-32 bg-muted/30'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='max-w-3xl mx-auto text-center'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6'>{t('cta.title')}</h2>
                    <p className='text-lg text-muted-foreground mb-8'>{t('cta.description')}</p>
                    <Button size='lg' onClick={scrollToContact} className='text-lg px-8 py-6 h-auto'>
                        {t('cta.button')}
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}

