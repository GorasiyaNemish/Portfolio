'use client';

import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';

export default function Footer() {
    const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>(
        'idle',
    );
    const timer = useRef<ReturnType<typeof setTimeout>>();
    useEffect(() => () => clearTimeout(timer.current), []);

    const copyEmail = async () => {
        clearTimeout(timer.current);
        try {
            await navigator.clipboard.writeText(GENERAL_INFO.email);
            setCopyState('copied');
        } catch {
            setCopyState('error');
        }
        timer.current = setTimeout(() => setCopyState('idle'), 3500);
    };

    return (
        <footer
            className="contact-section"
            id="contact"
            aria-labelledby="contact-title"
        >
            <div className="shell">
                <div className="contact-topline">
                    <p className="eyebrow">
                        <span className="section-index">06</span>Have something
                        in mind?
                    </p>
                    <span className="mono">LET’S MAKE IT HAPPEN ↙</span>
                </div>
                <a
                    href={`mailto:${GENERAL_INFO.email}`}
                    className="contact-title-link"
                    data-reveal="heading"
                >
                    <h2 id="contact-title">
                        Good things start
                        <br />
                        with{' '}
                        <span className="serif-accent">a conversation.</span>
                    </h2>
                    <span className="contact-arrow">
                        <ArrowUpRight strokeWidth={1} aria-hidden="true" />
                    </span>
                </a>
                <div className="contact-email-row">
                    <a
                        href={`mailto:${GENERAL_INFO.email}`}
                        className="contact-email"
                    >
                        {GENERAL_INFO.email}
                    </a>
                    <button
                        type="button"
                        className="copy-button"
                        onClick={copyEmail}
                        aria-label="Copy email address"
                    >
                        {copyState === 'copied' ? (
                            <Check size={17} aria-hidden="true" />
                        ) : (
                            <Copy size={17} aria-hidden="true" />
                        )}
                        <span>
                            {copyState === 'copied' ? 'Copied!' : 'Copy email'}
                        </span>
                    </button>
                    <span className="sr-only" role="status">
                        {copyState === 'copied'
                            ? 'Email address copied to clipboard.'
                            : copyState === 'error'
                              ? 'Unable to copy. Select the email address or use the email link.'
                              : ''}
                    </span>
                </div>
                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Nemish Gorasiya</p>
                    <div className="footer-socials">
                        {SOCIAL_LINKS.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer noopener"
                            >
                                {link.name}
                                <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                    <Link href="/#banner" className="back-to-top">
                        Back to top
                        <ArrowUp size={15} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
