import { ReactNode } from 'react';
import { SectionBackground } from '@/components/ui/section-background';
import Image from 'next/image';

interface SectionComponentProps {
    children: ReactNode;
    className?: string;
    imgSrc?: string;
}

export function SectionComponent({ children, className = '', imgSrc = '' }: SectionComponentProps) {
    return (
        <div className={`py-20 lg:py-32 relative ${className}`.trim()}>
            {imgSrc ? <Image src={imgSrc} alt='Section Background' fill className='object-cover' priority /> : <SectionBackground />}
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <div className='relative'>{children}</div>
            </div>
        </div>
    );
}
