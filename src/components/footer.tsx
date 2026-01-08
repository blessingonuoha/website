'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SectionBackground } from '@/components/ui/section-background';
import Image from 'next/image';

export function Footer() {
    const t = useTranslations('Footer');

    const footerSections = [
        {
            title: t('hardware'),
            links: [
                { label: t('surveillanceDrones'), href: '/drones', isPage: true },
                { label: t('smartAthleteVest'), href: '/smart-vest', isPage: true },
                { label: t('accessControl'), href: '/access-control', isPage: true },
                {
                    label: t('smartTrafficMonitoring'),
                    href: '/smart-traffic-monitoring',
                    isPage: true,
                },
                { label: t('turnstileGate'), href: '/turnstile-gate', isPage: true },
            ],
        },
        {
            title: t('software'),
            links: [
                { label: t('cargoParcelManagement'), href: '/cargo-management', isPage: true },
                { label: t('eCommerce'), href: '/e-commerce', isPage: true },
                { label: t('mobileMoney'), href: '/mobile-money', isPage: true },
                { label: t('staffPersonnelManagement'), href: '/staff-management', isPage: true },
            ],
        },
    ];

    const scrollToSection = (href: string) => {
        if (href.startsWith('#')) {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <footer className='relative overflow-hidden'>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12'>
                    {/* Company Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className='space-y-4'
                    >
                        <Image src='/lightbrain-logo-text.png' alt='Light Brain' width={150} height={32} className='h-14 w-auto object-contain' priority />
                        <p className='text-sm text-white'>{t('tagline')}</p>
                    </motion.div>

                    {/* Hardware Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <h4 className='font-semibold mb-4 text-white'>{footerSections[0].title}</h4>
                        <ul className='space-y-2'>
                            {footerSections[0].links.map((link, index) => (
                                <li key={index}>
                                    {link.isPage ? (
                                        <Link href={link.href} className='text-sm text-white hover:text-white/80 cursor-pointer transition-colors'>
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <button
                                            onClick={() => scrollToSection(link.href)}
                                            className='text-sm text-white hover:text-white/80 cursor-pointer transition-colors'
                                        >
                                            {link.label}
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Software Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h4 className='font-semibold mb-4 text-white'>{footerSections[1].title}</h4>
                        <ul className='space-y-2'>
                            {footerSections[1].links.map((link, index) => (
                                <li key={index}>
                                    {link.isPage ? (
                                        <Link href={link.href} className='text-sm text-white hover:text-white/80 cursor-pointer transition-colors'>
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <button
                                            onClick={() => scrollToSection(link.href)}
                                            className='text-sm text-white hover:text-white/80 cursor-pointer transition-colors'
                                        >
                                            {link.label}
                                        </button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className='space-y-4'
                    >
                        <h4 className='font-semibold mb-4 text-white'>{t('contact')}</h4>
                        <div className='space-y-3 text-sm'>
                            <div className='flex items-start space-x-3'>
                                <MapPin className='h-5 w-5 text-white mt-0.5 flex-shrink-0' />
                                <span className='text-white'>{t('address')}</span>
                            </div>
                            <div className='flex items-center space-x-3'>
                                <Phone className='h-5 w-5 text-white flex-shrink-0' />
                                <div className='flex flex-col space-y-1'>
                                    <a href='tel:+2348168434225' className='text-white hover:text-white/80 transition-colors'>
                                        +234 816 843 4225
                                    </a>
                                    <a href='tel:+237673352736' className='text-white hover:text-white/80 transition-colors'>
                                        +237 673 352 736
                                    </a>
                                </div>
                            </div>
                            <div className='flex items-center space-x-3'>
                                <Mail className='h-5 w-5 text-white flex-shrink-0' />
                                <a href='mailto:sales@lightbraincm.com' className='text-white hover:text-white/80 transition-colors'>
                                    sales@lightbraincm.com
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className='mt-12 pt-8 border-t border-white/10 text-center text-sm text-white'
                >
                    <p>
                        &copy; {new Date().getFullYear()} Light Brain. {t('rights')}
                    </p>
                </motion.div>
            </div>
        </footer>
    );
}
