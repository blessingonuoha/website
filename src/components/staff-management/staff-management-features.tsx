'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Users, Clock, Calendar, FileText, BarChart3, Shield } from 'lucide-react';
import { StyledCard } from '@/components/ui/styled-card';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
        },
    },
};

export function StaffManagementFeatures() {
    const t = useTranslations('StaffPersonnelPage');

    const sections = [
        {
            id: 'employee-management',
            title: t('sections.employeeManagement.title'),
            description: t('sections.employeeManagement.description'),
        },
        {
            id: 'attendance-tracking',
            title: t('sections.attendanceTracking.title'),
            description: t('sections.attendanceTracking.description'),
        },
        {
            id: 'leave-management',
            title: t('sections.leaveManagement.title'),
            description: t('sections.leaveManagement.description'),
        },
        {
            id: 'payroll-processing',
            title: t('sections.payrollProcessing.title'),
            description: t('sections.payrollProcessing.description'),
        },
        {
            id: 'performance-management',
            title: t('sections.performanceManagement.title'),
            description: t('sections.performanceManagement.description'),
        },
        {
            id: 'compliance-reporting',
            title: t('sections.complianceReporting.title'),
            description: t('sections.complianceReporting.description'),
        },
    ];

    const features = [
        {
            icon: Users,
            title: t('features.employeeManagement.title'),
            description: t('features.employeeManagement.description'),
        },
        {
            icon: Clock,
            title: t('features.attendanceTracking.title'),
            description: t('features.attendanceTracking.description'),
        },
        {
            icon: Calendar,
            title: t('features.leaveManagement.title'),
            description: t('features.leaveManagement.description'),
        },
        {
            icon: FileText,
            title: t('features.payrollProcessing.title'),
            description: t('features.payrollProcessing.description'),
        },
        {
            icon: BarChart3,
            title: t('features.performanceManagement.title'),
            description: t('features.performanceManagement.description'),
        },
        {
            icon: Shield,
            title: t('features.complianceReporting.title'),
            description: t('features.complianceReporting.description'),
        },
    ];

    return (
        <div className='py-20 lg:py-32 bg-gradient-to-br from-orange-900 via-orange-400 to-orange-900 relative overflow-hidden'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Main Sections */}
                <motion.div variants={containerVariants} initial='hidden' whileInView='visible' viewport={{ once: true }} className='space-y-16 mb-20'>
                    {sections.map((section, index) => (
                        <motion.div key={section.id} variants={itemVariants} className='max-w-4xl mx-auto'>
                            <h2 className='text-3xl sm:text-4xl font-bold mb-6 text-white'>{section.title}</h2>
                            <p className='text-lg text-white/80 leading-relaxed'>{section.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Key Features */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className='text-center mb-12'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-white'>{t('features.title')}</h2>
                </motion.div>

                <div className='relative overflow-hidden rounded-lg'>
                    <motion.div
                        variants={containerVariants}
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true }}
                        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative z-10 p-6'
                    >
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div key={index} variants={itemVariants}>
                                    <StyledCard icon={Icon} title={feature.title} description={feature.description} />
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
