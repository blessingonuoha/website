'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, PanInfo } from 'framer-motion';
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
    imageClassName = 'w-full h-full object-center',
    showIndicators = true,
    showArrows = true,
    transitionDuration = 0.5,
    autoPlay = true,
    autoPlayDelay = 3000,
}: ImageSlideshowProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const nextImage = () => {
        setSlideDirection('left');
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const previousImage = () => {
        setSlideDirection('right');
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        const swipeThreshold = 50;
        const velocityThreshold = 500;

        // Check if swipe is significant enough (either by distance or velocity)
        if (Math.abs(info.offset.x) > swipeThreshold || Math.abs(info.velocity.x) > velocityThreshold) {
            if (info.offset.x > 0 || info.velocity.x > 0) {
                previousImage();
            } else {
                nextImage();
            }
        }

        setIsDragging(false);
        // Resume autoplay after a short delay if it was enabled
        if (autoPlay && !isPaused) {
            setTimeout(() => setIsPaused(false), 100);
        }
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
            setSlideDirection('left');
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
            ref={containerRef}
            className={`relative h-full w-full rounded-3xl overflow-hidden ${className}`}
            onMouseEnter={() => !isDragging && setIsPaused(true)}
            onMouseLeave={() => !isDragging && setIsPaused(false)}
        >
            {/* Slideshow Container */}
            <motion.div
                className='relative w-full h-full'
                drag='x'
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragStart={() => {
                    setIsDragging(true);
                    setIsPaused(true);
                }}
                onDragEnd={handleDragEnd}
                style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
                {images.map((image, index) => {
                    const isActive = index === currentImageIndex;
                    const isNext = index === (currentImageIndex + 1) % images.length;
                    const isPrev = index === (currentImageIndex - 1 + images.length) % images.length;

                    // Determine initial x position based on slide direction and image position
                    let initialX = 0;
                    if (slideDirection === 'left' && isNext) {
                        initialX = 100; // Coming from right
                    } else if (slideDirection === 'right' && isPrev) {
                        initialX = -100; // Coming from left
                    } else if (slideDirection === 'left' && isPrev) {
                        initialX = -100; // Going away to left
                    } else if (slideDirection === 'right' && isNext) {
                        initialX = 100; // Going away to right
                    }

                    return (
                        <motion.div
                            key={`${image.src}-${index}`}
                            initial={{
                                opacity: index === 0 ? 1 : 0,
                                scale: index === 0 ? 1 : 0.95,
                                x: index === 0 ? 0 : initialX,
                            }}
                            animate={{
                                opacity: isActive ? 1 : 0,
                                scale: isActive ? 1 : 0.95,
                                x: isActive ? 0 : initialX,
                            }}
                            transition={{ duration: transitionDuration, ease: 'easeIn' }}
                            className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0'}`}
                            style={{ pointerEvents: isActive ? 'auto' : 'none' }}
                        >
                            <div className='relative w-full h-full flex items-center justify-center rounded-3xl overflow-hidden'>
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
            </motion.div>

            {/* Navigation Arrows */}
            {showArrows && images.length > 1 && (
                <div className={`${showArrows ? 'hidden lg:block' : 'hidden'}`}>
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
                </div>
            )}

            {/* Title and Description Overlay */}
            {(images[currentImageIndex].title || images[currentImageIndex].description) && (
                <div className='absolute bottom-10 left-0 z-30 px-4 w-[90%] mx-auto'>
                    <div className='relative bg-black/20 backdrop-blur-xs rounded-lg border border-white/10 p-4'>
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
            {images.length > 1 && (
                <div className={`absolute md:bottom-8 bottom-0 left-1/2 -translate-x-1/2 z-40 flex gap-2 ${showIndicators ? 'flex' : 'hidden lg:flex'}`}>
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                const direction = index > currentImageIndex ? 'left' : 'right';
                                setSlideDirection(direction);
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
