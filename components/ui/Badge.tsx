import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'error';
}

export default function Badge({
    children,
    variant = 'primary',
    className = '',
    ...props
}: BadgeProps) {
    const variants = {
        primary: 'bg-primary-container text-black',
        secondary: 'bg-secondary-container text-on-secondary',
        success: 'bg-green-900 text-green-100',
        error: 'bg-error-container text-error',
    };

    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-label-md font-semibold ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </span>
    );
}
