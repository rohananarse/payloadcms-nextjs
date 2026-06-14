import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    variant?: 'default' | 'glass' | 'elevated';
}

export default function Card({
    children,
    variant = 'default',
    className = '',
    ...props
}: CardProps) {
    const variants = {
        default: 'bg-surface-container border border-white/10 rounded-lg p-6',
        glass: 'bg-surface-container/50 border border-white/10 rounded-lg p-6 shadow-glass backdrop-blur-md',
        elevated: 'bg-surface-container-high border border-white/10 rounded-lg p-6 shadow-elevation-2',
    };

    return (
        <div className={`${variants[variant]} ${className}`} {...props}>
            {children}
        </div>
    );
}
