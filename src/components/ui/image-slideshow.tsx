'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface ImageSlideshowImage {
    src: string;
    alt: string;
    title?: string;
    description?: string;
}

interface ImageSlideshowProps {
    images: ImageSlideshowImage[];
    width?: number;
    height?: number;
    className?: string;
    imageClassName?: string;
    showIndicators?: boolean;
    showArrows?: boolean;
    transitionDuration?: number;
    autoPlay?: boolean;
    autoPlayDelay?: number;
}

export function ImageSlideshow({
    images,
    width = 1000,
    height = 1500,
    className = '',
    imageClassName = 'w-auto h-auto object-contain object-center rounded-3xl',
    showIndicators = true,
    showArrows = false,
    transitionDuration = 0.5,
    autoPlay = true,
    autoPlayDelay = 3000,
}: ImageSlideshowProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const previousImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // Auto-play functionality
    useEffect(() => {
        if (!autoPlay || images.length <= 1 || isPaused) {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
            return;
        }

        intervalRef.current = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, autoPlayDelay);

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [autoPlay, autoPlayDelay, images.length, isPaused]);

    if (images.length === 0) {
        return null;
    }

    return (
        <div
            className={`relative w-[500px] h-[500px] max-h-full max-w-full rounded-3xl overflow-hidden ${className}`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Slideshow Container */}
            <div className='relative w-full h-full '>
                {images.map((image, index) => {
                    const isActive = index === currentImageIndex;
                    return (
                        <motion.div
                            key={`${image.src}-${index}`}
                            initial={{ opacity: index === 0 ? 1 : 0, scale: index === 0 ? 1 : 0.95 }}
                            animate={{
                                opacity: isActive ? 1 : 0,
                                scale: isActive ? 1 : 0.95,
                            }}
                            transition={{ duration: transitionDuration, ease: 'easeInOut' }}
                            className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0'}`}
                            style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                        >
                            <div className='relative w-full h-full'>
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    width={width}
                                    height={height}
                                    className={imageClassName}
                                    priority={index === 0}
                                    unoptimized={false}
                                />
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Navigation Arrows */}
            {showArrows && images.length > 1 && (
                <>
                    <button
                        onClick={previousImage}
                        onMouseEnter={() => setIsPaused(true)}
                        className='absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-40 p-1.5 sm:p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50'
                        aria-label='Previous image'
                    >
                        <ChevronLeft className='h-4 w-4 sm:h-6 sm:w-6 text-white' />
                    </button>
                    <button
                        onClick={nextImage}
                        onMouseEnter={() => setIsPaused(true)}
                        className='absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-40 p-1.5 sm:p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary/50'
                        aria-label='Next image'
                    >
                        <ChevronRight className='h-4 w-4 sm:h-6 sm:w-6 text-white' />
                    </button>
                </>
            )}

            {/* Title and Description Overlay */}
            {(images[currentImageIndex].title || images[currentImageIndex].description) && (
                <div className='absolute bottom-0 left-0 z-30 p-4 sm:p-6 max-w-full sm:max-w-full'>
                    <div className='relative bg-black/20 backdrop-blur-xs rounded-lg p-4 sm:p-6 border border-white/10'>
                        {images[currentImageIndex].title && (
                            <h3 className='text-white text-xl sm:text-2xl font-bold mb-2 sm:mb-3'>{images[currentImageIndex].title}</h3>
                        )}
                        {images[currentImageIndex].description && (
                            <p className='text-white text-sm sm:text-base leading-relaxed opacity-95'>{images[currentImageIndex].description}</p>
                        )}
                    </div>
                </div>
            )}

            {/* Slide Indicators */}
            {showIndicators && images.length > 1 && (
                <div className='absolute bottom-0 left-1/2 -translate-x-1/2 z-40 flex gap-2'>
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentImageIndex(index);
                                setIsPaused(true);
                            }}
                            onMouseEnter={() => setIsPaused(true)}
                            className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                                index === currentImageIndex ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
