'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

interface StyledCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    children?: ReactNode;
    className?: string;
}

export function StyledCard({ icon: Icon, title, description, children, className }: StyledCardProps) {
    return (
        <Card
            className={`h-full transition-all duration-300 border-border/50 relative overflow-hidden group shadow-gray-900 bg-black/90 ${className || ''}`}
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
                <div className='flex items-center space-x-4 mb-2'>
                    <div
                        className='p-3 border border-white/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300'
                        style={{
                            boxShadow: '0 2px 4px rgba(139, 92, 246, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        <Icon className='h-8 w-8 text-white' />
                    </div>
                    <CardTitle className='text-xl lg:text-2xl text-white'>{title}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className='relative z-10'>
                <CardDescription className='text-base leading-relaxed text-white/70'>{description}</CardDescription>
                {children}
            </CardContent>
        </Card>
    );
}

