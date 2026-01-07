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
        </div>
    );
}
