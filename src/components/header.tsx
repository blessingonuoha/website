'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetFooter } from '@/components/ui/sheet';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu';
import { Link, useRouter, usePathname } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState<number | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const t = useTranslations('Navigation');
    const router = useRouter();
    const locale = useLocale() as 'en' | 'fr';
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsLanguageDropdownOpen(false);
            }
        };

        if (isLanguageDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isLanguageDropdownOpen]);

    const languages = [
        { code: 'en', label: 'EN' },
        { code: 'fr', label: 'FR' },
    ];

    const currentLanguage = languages.find((lang) => lang.code === locale) || languages[0];

    const navItems = [
        {
            label: t('hardware'),
            href: '#hardware',
            submenu: [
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
            label: t('software'),
            href: '#software',
            submenu: [
                { label: t('cargoParcelManagement'), href: '/cargo-management', isPage: true },
                { label: t('eCommerce'), href: '/e-commerce', isPage: true },
                { label: t('mobileMoney'), href: '/mobile-money', isPage: true },
                { label: t('staffPersonnelManagement'), href: '/staff-management', isPage: true },
            ],
        },
        {
            label: t('aboutUs'),
            href: '#about',
            submenu: [
                { label: t('aboutLightBrain'), href: '/about-us', isPage: true },
                { label: t('faqs'), href: '/faq', isPage: true },
            ],
        },
        { label: t('contactUs'), href: '/contact-us', isPage: true },
    ];

    const handleNavigation = (href: string, isPage?: boolean) => {
        setIsMobileMenuOpen(false);
        if (isPage) {
            router.push(href);
        } else if (href.startsWith('#')) {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300 shadow-md bg-black/60 backdrop-blur-sm')}
        >
            <nav className='container mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex items-center justify-between h-16 lg:h-20'>
                    {/* Logo */}
                    <Link href='/' className='flex items-center'>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Image
                                src='/lightbrain-logo-text.png'
                                alt='Light Brain'
                                width={150}
                                height={32}
                                className='h-10 md:h-14 w-auto object-contain'
                                priority
                            />
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className='hidden lg:flex items-center space-x-1'>
                        <NavigationMenu>
                            <NavigationMenuList className='flex items-center space-x-1'>
                                {navItems.map((item, index) => (
                                    <NavigationMenuItem key={index}>
                                        {item.submenu ? (
                                            <div className='relative' onMouseEnter={() => setActiveSubmenu(index)} onMouseLeave={() => setActiveSubmenu(null)}>
                                                <NavigationMenuLink
                                                    onClick={() => handleNavigation(item.href)}
                                                    className='px-4 py-2 text-sm font-medium text-white hover:text-white hover:bg-black/80 rounded-md transition-colors cursor-pointer'
                                                >
                                                    {item.label}
                                                </NavigationMenuLink>
                                                <div
                                                    className={cn(
                                                        'absolute top-full left-0 pt-2 w-64 transition-all duration-200',
                                                        activeSubmenu === index ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                                                    )}
                                                >
                                                    <div className='bg-black/95 rounded-lg shadow-lg p-2'>
                                                        {item.submenu.map((subItem, subIndex) => (
                                                            <Link
                                                                key={subIndex}
                                                                href={subItem.href}
                                                                className='block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-black hover:bg-white rounded-md transition-colors'
                                                            >
                                                                {subItem.label}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <NavigationMenuLink
                                                onClick={() => handleNavigation(item.href, item.isPage)}
                                                className='px-4 py-2 text-sm font-medium text-white hover:bg-black/80 hover:text-white rounded-md transition-colors cursor-pointer'
                                            >
                                                {item.label}
                                            </NavigationMenuLink>
                                        )}
                                    </NavigationMenuItem>
                                ))}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Language Switcher & Mobile Menu */}
                    <div className='flex items-center space-x-4'>
                        <div className='hidden sm:block relative' ref={dropdownRef}>
                            <Button
                                variant='default'
                                size='sm'
                                onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                                className='flex items-center gap-1.5 bg-white text-black hover:bg-white hover:text-black cursor-pointer'
                            >
                                <span>{currentLanguage.label}</span>
                                <ChevronDown className={`h-4 w-4 transition-transform ${isLanguageDropdownOpen ? 'rotate-180' : ''}`} />
                            </Button>
                            {isLanguageDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className='absolute right-0 mt-2 w-32 bg-black/95  rounded-lg shadow-lg z-50'
                                >
                                    <div className='p-1'>
                                        {languages.map((lang) => (
                                            <Link
                                                key={lang.code}
                                                href={pathname}
                                                locale={lang.code}
                                                onClick={() => setIsLanguageDropdownOpen(false)}
                                                className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors hover:text-black hover:bg-white ${
                                                    locale === lang.code ? 'bg-black/80 text-white font-medium' : 'text-white/80 hover:bg-black/80'
                                                }`}
                                            >
                                                {lang.label}
                                            </Link>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {/* Mobile Menu */}
                        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                            <SheetTrigger asChild className='lg:hidden bg-black/80 border border-white/10 rounded-md text-white'>
                                <Button variant='ghost' size='icon'>
                                    <Menu className='h-6 w-6 text-white' />
                                </Button>
                            </SheetTrigger>
                            <SheetContent
                                side='right'
                                className='w-[300px] sm:w-[400px] bg-black/95 backdrop-blur-sm text-white p-0 flex flex-col border-l border-white/10'
                            >
                                <SheetHeader className='px-6 py-4 border-b border-white/10'>
                                    <div className='flex items-center'>
                                        <Image
                                            src='/lightbrain-logo-text.png'
                                            alt='Light Brain'
                                            width={120}
                                            height={28}
                                            className='h-10 w-auto object-contain'
                                        />
                                    </div>
                                </SheetHeader>
                                <div className='flex-1 overflow-y-auto px-6 py-4'>
                                    <nav className='flex flex-col space-y-1'>
                                        {navItems.map((item, index) => (
                                            <div key={index} className='space-y-1'>
                                                <button
                                                    onClick={() => handleNavigation(item.href, item.isPage)}
                                                    className='w-full text-left px-3 py-2.5 text-base font-medium text-white hover:bg-black/80 hover:text-white rounded-md transition-colors focus:bg-black/80 focus:text-white focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-black/95'
                                                >
                                                    {item.label}
                                                </button>
                                                {item.submenu && (
                                                    <div className='ml-4 space-y-0.5 border-l border-white/10 pl-4'>
                                                        {item.submenu.map((subItem, subIndex) =>
                                                            subItem.isPage ? (
                                                                <Link
                                                                    key={subIndex}
                                                                    href={subItem.href}
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className='block w-full text-left px-3 py-2 text-sm text-white/80 rounded-md transition-colors hover:text-black hover:bg-white focus:text-black focus:bg-white focus:outline-none'
                                                                >
                                                                    {subItem.label}
                                                                </Link>
                                                            ) : (
                                                                <button
                                                                    key={subIndex}
                                                                    onClick={() => handleNavigation(subItem.href)}
                                                                    className='w-full text-left px-3 py-2 text-sm text-white/80 rounded-md transition-colors hover:text-black hover:bg-white focus:text-black focus:bg-white focus:outline-none'
                                                                >
                                                                    {subItem.label}
                                                                </button>
                                                            )
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </nav>
                                </div>
                                <SheetFooter className='px-6 py-4 border-t border-white/10 flex-row justify-start gap-2'>
                                    <Link href={pathname} locale='en' onClick={() => setIsMobileMenuOpen(false)}>
                                        <Button
                                            variant={locale === 'en' ? 'outline' : 'default'}
                                            size='sm'
                                            className={locale === 'en' ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90' : ''}
                                        >
                                            English
                                        </Button>
                                    </Link>
                                    <Link href={pathname} locale='fr' onClick={() => setIsMobileMenuOpen(false)}>
                                        <Button
                                            variant={locale === 'fr' ? 'outline' : 'default'}
                                            size='sm'
                                            className={locale === 'fr' ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90' : ''}
                                        >
                                            Français
                                        </Button>
                                    </Link>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </nav>
        </motion.header>
    );
}
