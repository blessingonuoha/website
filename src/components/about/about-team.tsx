'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { SectionBackground } from '@/components/ui/section-background';

export function AboutTeam() {
    const t = useTranslations('AboutUs');

    const members = [
        {
            name: t('team.member1.name'),
            role: t('team.member1.role'),
            description: t('team.member1.description'),
            image: '/kovic-head-shot.png',
        },
        {
            name: t('team.member2.name'),
            role: t('team.member2.role'),
            description: t('team.member2.description'),
            image: '/blessing-head-shot.jpg',
        },
        // {
        //     name: t('team.member3.name'),
        //     role: t('team.member3.role'),
        //     description: t('team.member3.description'),
        //     image: '/placeholder-team-3.jpg',
        // },
        // {
        //     name: t('team.member4.name'),
        //     role: t('team.member4.role'),
        //     description: t('team.member4.description'),
        //     image: '/placeholder-team-4.jpg',
        // },
    ];

    return (
        <section className='relative py-20 lg:py-32 bg-muted/30 overflow-hidden'>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-white text-3xl sm:text-4xl lg:text-5xl font-bold mb-4'>{t('team.title')}</h2>
                    <p className='text-lg text-white max-w-3xl mx-auto'>{t('team.subtitle')}</p>
                </motion.div>

                <div className='flex justify-center'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-2xl'>
                        {members.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card
                                    className='h-full transition-all duration-300 border-border/20 relative overflow-hidden group shadow-gray-900 bg-black/90 text-center'
                                    style={{
                                        boxShadow:
                                            '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
                                    }}
                                >
                                    {/* 3D Gradient Overlay */}
                                    <div
                                        className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300'
                                        style={{
                                            background:
                                                'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 50%, rgba(99, 102, 241, 0.1) 100%)',
                                        }}
                                    />

                                    {/* Shine Effect */}
                                    <motion.div
                                        className='absolute inset-0 opacity-0 group-hover:opacity-30'
                                        style={{
                                            background: 'linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                                            width: '200%',
                                            height: '200%',
                                        }}
                                        animate={{
                                            x: ['-100%', '100%'],
                                            y: ['-100%', '100%'],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        }}
                                    />

                                    <CardHeader className='relative z-10'>
                                        <div className='relative w-32 h-32 mx-auto rounded-full overflow-hidden bg-muted'>
                                            <Image src={member.image} alt={member.name} width={128} height={128} className='w-full h-full object-cover' />
                                        </div>
                                    </CardHeader>
                                    <CardContent className='space-y-3 relative z-10'>
                                        <CardTitle className='text-xl lg:text-2xl text-white'>{member.name}</CardTitle>
                                        <CardDescription className='text-base leading-relaxed text-white/70'>{member.role}</CardDescription>
                                        {member.description && <p className='text-sm text-white/60 leading-relaxed pt-2'>{member.description}</p>}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
