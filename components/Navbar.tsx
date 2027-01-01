'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';

const LINKS = [
    { name: 'Work', id: 'selected-projects' },
    { name: 'About', id: 'about-me' },
    { name: 'Stack', id: 'my-stack' },
    { name: 'Experience', id: 'my-experience' },
    { name: 'Education', id: 'my-education' },
];

export default function Navbar() {
    const [active, setActive] = useState('');
    const [open, setOpen] = useState(false);
    const dialog = useRef<HTMLDialogElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        setActive('');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-15% 0px -60% 0px', threshold: 0 },
        );
        document
            .querySelectorAll('section[id], footer[id]')
            .forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, [pathname]);

    useEffect(() => {
        if (open) dialog.current?.showModal();
        else dialog.current?.close();
        const previous = document.body.style.overflow;
        if (open) document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    const close = () => setOpen(false);
    return (
        <header className="site-header">
            <div className="shell nav-inner">
                <Link
                    href="/"
                    className="wordmark"
                    aria-label="Nemish Gorasiya — home"
                    onClick={close}
                >
                    <span className="monogram" aria-hidden="true">
                        n<span>.</span>
                    </span>
                    <span>
                        Nemish Gorasiya
                        <span className="wordmark-role">Software Engineer</span>
                    </span>
                </Link>
                <nav aria-label="Main navigation" className="desktop-nav">
                    {LINKS.map((link) => (
                        <Link
                            href={`/#${link.id}`}
                            key={link.id}
                            className={
                                active === link.id
                                    ? 'nav-link is-active'
                                    : 'nav-link'
                            }
                            aria-current={
                                active === link.id ? 'location' : undefined
                            }
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <Link className="nav-contact" href="/#contact">
                    Let&apos;s talk{' '}
                    <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <button
                    type="button"
                    className="menu-toggle icon-button"
                    aria-label="Open navigation menu"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    onClick={() => setOpen(true)}
                >
                    <Menu size={22} />
                </button>
            </div>
            <dialog
                id="mobile-menu"
                className="mobile-menu"
                ref={dialog}
                onClose={close}
                onClick={(event) => {
                    if (event.target === dialog.current) close();
                }}
                aria-label="Navigation menu"
            >
                <div className="mobile-menu-header">
                    <span className="eyebrow">Navigation</span>
                    <button
                        type="button"
                        className="icon-button"
                        onClick={close}
                        aria-label="Close navigation menu"
                        autoFocus
                    >
                        <X />
                    </button>
                </div>
                <nav aria-label="Mobile navigation">
                    <Link href="/" onClick={close}>
                        <span className="mono">00</span>Home
                        <ArrowUpRight />
                    </Link>
                    {LINKS.map((link, index) => (
                        <Link
                            href={`/#${link.id}`}
                            onClick={close}
                            key={link.id}
                            aria-current={
                                active === link.id ? 'location' : undefined
                            }
                        >
                            <span className="mono">0{index + 1}</span>
                            {link.name}
                            <ArrowUpRight />
                        </Link>
                    ))}
                    <Link href="/#contact" onClick={close}>
                        <span className="mono">06</span>Contact
                        <ArrowUpRight />
                    </Link>
                </nav>
                <div className="mobile-menu-footer">
                    <a href={`mailto:${GENERAL_INFO.email}`}>
                        {GENERAL_INFO.email}
                    </a>
                    <div>
                        {SOCIAL_LINKS.map((link) => (
                            <a
                                href={link.url}
                                target="_blank"
                                rel="noreferrer noopener"
                                key={link.name}
                            >
                                {link.name}
                                <ArrowUpRight size={14} />
                            </a>
                        ))}
                    </div>
                </div>
            </dialog>
        </header>
    );
}
