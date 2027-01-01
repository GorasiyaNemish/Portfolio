import type { Metadata } from 'next';
import { DM_Sans, Manrope } from 'next/font/google';
import './globals.css';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ScrollProgressIndicator from '@/components/ScrollProgressIndicator';
import PageMotion from '@/components/PageMotion';

const headingFont = Manrope({
    subsets: ['latin'],
    variable: '--font-heading',
    display: 'swap',
});
const bodyFont = DM_Sans({
    subsets: ['latin'],
    variable: '--font-body',
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: 'Nemish Gorasiya — Software Engineer',
        template: '%s | Nemish Gorasiya',
    },
    description:
        'Software engineer and creative full stack developer. Explore Nemish Gorasiya’s work in web development, real-time collaboration, and AI-powered experiences.',
};

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
            <body
                className={`${headingFont.variable} ${bodyFont.variable} antialiased`}
            >
                <a className="skip-link" href="#main-content">
                    Skip to content
                </a>
                <Navbar />
                <PageMotion>
                    <main id="main-content" tabIndex={-1}>
                        {children}
                    </main>
                    <Footer />
                </PageMotion>
                <ScrollProgressIndicator />
            </body>
        </html>
    );
}
