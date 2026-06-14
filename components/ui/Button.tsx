import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    isLoading?: boolean;
}

export default function Button({
    variant = 'primary',
    size = 'md',
    children,
    isLoading = false,
    className = '',
    ...props
}: ButtonProps) {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-primary-container text-black hover:bg-[#ff7a1a] active:bg-[#e55a00]',
        secondary: 'border border-white/20 text-on-surface hover:bg-surface-container',
        ghost: 'text-on-surface hover:text-primary-container',
    };

    const sizes = {
        sm: 'px-4 py-2 text-label-md',
        md: 'px-8 py-3 text-label-lg',
        lg: 'px-10 py-4 text-title-md',
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={isLoading}
            {...props}
        >
            {isLoading ? '...' : children}
        </button>
    );
}
