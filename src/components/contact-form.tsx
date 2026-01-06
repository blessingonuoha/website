'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useTranslations } from 'next-intl';
import { Loader2, Send, CheckCircle2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { SectionBackground } from '@/components/ui/section-background';

const formSchema = (t: (key: string) => string) =>
    z.object({
        name: z.string().min(2, { message: t('form.errors.nameMin') }),
        email: z.string().email({ message: t('form.errors.emailInvalid') }),
        phone: z.string().optional(),
        message: z.string().min(10, { message: t('form.errors.messageMin') }),
    });

export function ContactForm() {
    const t = useTranslations('Contact');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<z.infer<ReturnType<typeof formSchema>>>({
        resolver: zodResolver(formSchema(t)),
        defaultValues: {
            name: '',
            email: '',
            phone: '',
            message: '',
        },
    });

    async function onSubmit(values: z.infer<ReturnType<typeof formSchema>>) {
        setIsSubmitting(true);
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            console.log('Form submitted:', values);
            setIsSubmitted(true);
            form.reset();
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <section id='contact' className='relative py-20 lg:py-32 overflow-hidden'>
            <SectionBackground />
            <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-16'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('title')}</h2>
                    <p className='text-lg text-gray-300 max-w-2xl mx-auto'>{t('description')}</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className='max-w-2xl mx-auto'
                >
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <FormField
                                    control={form.control}
                                    name='name'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-white'>{t('form.name')}</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={t('form.namePlaceholder')}
                                                    className='bg-black py-6 border-gray-800 text-white placeholder:text-gray-500 focus:border-primary'
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name='email'
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-white'>{t('form.email')}</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type='email'
                                                    placeholder={t('form.emailPlaceholder')}
                                                    className='bg-black py-6 border-gray-800 text-white placeholder:text-gray-500 focus:border-primary'
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name='phone'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='text-white'>{t('form.phone')}</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='tel'
                                                placeholder={t('form.phonePlaceholder')}
                                                className='bg-black py-6 border-gray-800 text-white placeholder:text-gray-500 focus:border-primary'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name='message'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className='text-white'>{t('form.message')}</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder={t('form.messagePlaceholder')}
                                                className='min-h-[120px] bg-black border-gray-800 text-white placeholder:text-gray-500 focus:border-primary'
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type='submit' size='lg' className='w-full py-6 cursor-pointer' disabled={isSubmitting || isSubmitted}>
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                        {t('form.submitting')}
                                    </>
                                ) : isSubmitted ? (
                                    <>
                                        <CheckCircle2 className='mr-2 h-4 w-4' />
                                        {t('form.submitted')}
                                    </>
                                ) : (
                                    <>
                                        <Send className='mr-2 h-4 w-4' />
                                        {t('form.submit')}
                                    </>
                                )}
                            </Button>
                        </form>
                    </Form>
                </motion.div>
            </div>
        </section>
    );
}
