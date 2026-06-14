'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

const navItems = [
    { href: '/', label: 'Home' },
    { href: '/capabilities', label: 'Capabilities' },
    { href: '/products', label: 'Products' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-background/95 backdrop-blur-md">
            <div className="container flex items-center justify-between py-4">
                {/* Logo */}
                <Link href="/" className="font-display text-2xl font-bold text-primary-container">
                    Sampada
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden gap-8 md:flex">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-label-lg transition-colors duration-200 ${isActive
                                        ? 'text-primary-container font-semibold'
                                        : 'text-on-surface hover:text-primary-container'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex flex-col gap-1 md:hidden"
                    aria-label="Toggle menu"
                >
                    <span
                        className={`h-0.5 w-6 bg-on-surface transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                            }`}
                    />
                    <span
                        className={`h-0.5 w-6 bg-on-surface transition-all duration-300 ${isOpen ? 'opacity-0' : ''
                            }`}
                    />
                    <span
                        className={`h-0.5 w-6 bg-on-surface transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="border-t border-white/10 bg-surface-container md:hidden">
                    <div className="container flex flex-col gap-4 py-4">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-label-lg transition-colors duration-200 ${isActive
                                            ? 'text-primary-container font-semibold'
                                            : 'text-on-surface hover:text-primary-container'
                                        }`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </nav>
    );
}
