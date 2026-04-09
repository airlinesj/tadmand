import type { Metadata } from 'next';
import React from 'react';
import { FloatingRibbons } from '@/components/effects/FloatingRibbons';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tadiwa Mandaza | Creative Portfolio',
  description:
    'Premium personal portfolio for Tadiwa Mandaza - Creative professional specializing in design and development',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Tadiwa Mandaza | Creative Portfolio',
    description:
      'Premium personal portfolio featuring creative design and development work',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFD1DC" />
      </head>
      <body className="bg-white text-slate-900 antialiased selection:bg-blush-pink selection:text-rose-gold">
        {/* Global background effects */}
        <FloatingRibbons />

        {/* Main content */}
        <div className="relative z-0">
          {children}
        </div>

        {/* Global footer (optional) */}
        <footer className="relative z-10 py-8 px-4 md:px-8 text-center text-sm text-rose-gold/60 border-t border-blush-pink/20">
          <p>
            © {new Date().getFullYear()} Tadiwa Mandaza. Crafted with elegance
            and precision.
          </p>
        </footer>
      </body>
    </html>
  );
}
