import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Hanken_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

// Font imports
const hankenGrotesk = Hanken_Grotesk({
    subsets: ['latin'],
    variable: '--font-hanken-grotesk',
    weight: ['400', '600', '700', '800'],
});

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    weight: ['400', '500', '600'],
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains-mono',
    weight: ['400', '500'],
});

export const metadata: Metadata = {
    title: 'Sampada Engineering | Precision Defined',
    description: 'Delivering high-stakes mechanical solutions for aerospace, automotive, and heavy industry sectors with nanometer accuracy.',
    keywords: ['engineering', 'precision', 'machining', 'aerospace', 'manufacturing'],
    authors: [{ name: 'Sampada Engineering Works' }],
    openGraph: {
        title: 'Sampada Engineering Works | Precision Defined',
        description: 'Precision engineering since 1995',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
                />
            </head>
            <body
                className={`${hankenGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-background text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container dark`}
            >
                <Navbar />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
