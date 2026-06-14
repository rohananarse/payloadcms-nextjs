import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    wrapperClassName?: string;
}

export default function Input({
    label,
    error,
    wrapperClassName = '',
    className = '',
    type = 'text',
    ...props
}: InputProps) {
    return (
        <div className={`w-full ${wrapperClassName}`}>
            {label && (
                <label className="block mb-2 text-label-md font-semibold text-on-surface">
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`w-full px-4 py-3 rounded-md bg-surface-container border border-white/10 text-on-surface placeholder-on-surface/50 transition-colors duration-200 focus:outline-none focus:border-primary focus:bg-surface-container-high disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-label-sm text-error">{error}</p>
            )}
        </div>
    );
}
