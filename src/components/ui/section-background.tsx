'use client';

import { motion } from 'framer-motion';

export function SectionBackground() {
    return (
        <div className='absolute inset-0'>
            {/* Base Gradient */}
            <div
                className='absolute inset-0'
                style={{
                    background: 'black',
                }}
            />

            {/* Animated Gradient Overlay */}
            <motion.div
                className='absolute inset-0 opacity-40'
                style={{
                    background:
                        'radial-gradient(ellipse at top left, rgba(139, 92, 246, 0.3) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
                }}
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Grid Pattern Overlay */}
            <div
                className='absolute inset-0 opacity-[0.03]'
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px',
                }}
            />

            {/* Animated Orbs */}
            <motion.div
                className='absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl will-change-[transform,opacity]'
                style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)',
                }}
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2],
                    x: [0, 50, 0],
                    y: [0, -30, 0],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className='absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl will-change-[transform,opacity]'
                style={{
                    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, transparent 70%)',
                }}
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.3, 0.2, 0.3],
                    x: [0, -40, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className='absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full blur-3xl will-change-[transform,opacity]'
                style={{
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)',
                }}
                animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.15, 0.35, 0.15],
                    x: [0, 30, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
        </div>
    );
}
