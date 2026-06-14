import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Primary Colors (Safety Orange base)
                primary: '#ffb693',
                'primary-container': '#ff6b00',
                'on-primary': '#561f00',
                'on-primary-container': '#572000',
                'primary-fixed': '#ffdbcc',
                'primary-fixed-dim': '#ffb693',
                'on-primary-fixed': '#351000',
                'on-primary-fixed-variant': '#7a3000',

                // Secondary Colors (Steel Blue)
                secondary: '#b8c8da',
                'secondary-container': '#394857',
                'on-secondary': '#223240',
                'on-secondary-container': '#a7b7c8',
                'secondary-fixed': '#d4e4f6',
                'secondary-fixed-dim': '#b8c8da',
                'on-secondary-fixed': '#0d1d2a',
                'on-secondary-fixed-variant': '#394857',

                // Tertiary Colors
                tertiary: '#ffb4ac',
                'tertiary-container': '#ff675c',
                'on-tertiary': '#690006',
                'on-tertiary-container': '#6a0006',
                'tertiary-fixed': '#ffdad6',
                'tertiary-fixed-dim': '#ffb4ac',
                'on-tertiary-fixed': '#410002',
                'on-tertiary-fixed-variant': '#93000d',

                // Surface & Background (Dark Mode)
                background: '#131313',
                'on-background': '#e5e2e1',
                surface: '#131313',
                'surface-dim': '#131313',
                'surface-bright': '#393939',
                'surface-container-lowest': '#0e0e0e',
                'surface-container-low': '#1c1b1b',
                'surface-container': '#20201f',
                'surface-container-high': '#2a2a2a',
                'surface-container-highest': '#353535',
                'on-surface': '#e5e2e1',
                'on-surface-variant': '#e2bfb0',
                'surface-tint': '#ffb693',
                'surface-variant': '#353535',

                // Inverse Colors
                'inverse-surface': '#e5e2e1',
                'inverse-on-surface': '#313030',
                'inverse-primary': '#a04100',

                // Outline & Borders
                outline: '#a98a7d',
                'outline-variant': '#5a4136',

                // Error & Status
                error: '#ffb4ab',
                'on-error': '#690005',
                'error-container': '#93000a',
                'on-error-container': '#ffdad6',

                // Additional Semantic Colors
                neutral: '#7a7a7a',
            },
            fontSize: {
                'display-lg': ['64px', { lineHeight: '72px', fontWeight: '800', letterSpacing: '-0.02em' }],
                'headline-lg': ['48px', { lineHeight: '56px', fontWeight: '700', letterSpacing: '-0.01em' }],
                'headline-md': ['32px', { lineHeight: '40px', fontWeight: '600' }],
                'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
                'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
                'label-caps': ['12px', { lineHeight: '16px', fontWeight: '500', letterSpacing: '0.1em' }],
            },
            fontFamily: {
                display: ['Hanken Grotesk', 'var(--font-hanken-grotesk)', 'sans-serif'],
                sans: ['Inter', 'var(--font-inter)', 'sans-serif'],
                mono: ['JetBrains Mono', 'var(--font-jetbrains-mono)', 'monospace'],
            },
            boxShadow: {
                glass: '0 0 0 1px rgba(255, 255, 255, 0.1)',
                glow: '0 0 32px 0 rgba(255, 107, 0, 0.2)',
                'elevation-1': '0 2px 4px rgba(0, 0, 0, 0.3)',
                'elevation-2': '0 8px 16px rgba(0, 0, 0, 0.4)',
                'elevation-3': '0 12px 32px rgba(0, 0, 0, 0.5)',
            },
            borderRadius: {
                'xs': '4px',
                'sm': '8px',
                'base': '8px',
                'md': '12px',
                'lg': '16px',
                'xl': '24px',
                '2xl': '32px',
                'full': '9999px',
            },
            spacing: {
                'xs': '4px',
                'sm': '8px',
                'md': '12px',
                'lg': '16px',
                'xl': '24px',
                '2xl': '32px',
                '3xl': '48px',
                '4xl': '64px',
                'gutter': '24px',
                'gutter-sm': '16px',
                'gutter-lg': '32px',
            },
            maxWidth: {
                'container': '1280px',
                'desktop': '1280px',
            },
        },
    },
    plugins: [],
};

export default config;
