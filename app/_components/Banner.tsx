'use client';

import dynamic from 'next/dynamic';
import {
    ArrowDown,
    ArrowDownRight,
    ArrowUpRight,
    FileDown,
} from 'lucide-react';
import { useRef } from 'react';

const HeroModel = dynamic(() => import('@/components/HeroModel'), {
    ssr: false,
    loading: () => (
        <div className="model-placeholder" aria-hidden="true">
            <span>n.</span>
        </div>
    ),
});

export default function Banner() {
    const container = useRef<HTMLElement>(null);
    return (
        <section
            className="hero shell"
            id="banner"
            ref={container}
            aria-labelledby="hero-title"
        >
            <div className="hero-topline hero-enter">
                <p className="eyebrow">
                    <span className="status-dot" />
                    Software engineer. Creative thinker.
                </p>
                <span className="mono hero-note">Code &amp; craft ↗</span>
            </div>
            <div className="hero-grid">
                <div className="hero-copy">
                    <h1 id="hero-title">
                        <span className="hero-line">
                            <span>Engineering,</span>
                        </span>
                        <span className="hero-line">
                            <span>with a creative</span>
                        </span>
                        <span className="hero-line">
                            <span className="serif-accent">perspective.</span>
                        </span>
                    </h1>
                    <div className="hero-description hero-enter">
                        <span className="intro-rule" />
                        <p>
                            Hi, I&apos;m <strong>Nemish</strong>. A full stack
                            developer blending thoughtful design, modern web
                            technologies, and AI to build better digital
                            experiences.
                        </p>
                    </div>
                    <div className="hero-actions hero-enter">
                        <a
                            className="button button-primary"
                            href="#selected-projects"
                        >
                            Explore my work{' '}
                            <ArrowDownRight size={18} aria-hidden="true" />
                        </a>
                        <a
                            className="text-link"
                            href="/pdf/Nemish Gorasiya Resume.pdf"
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            View résumé{' '}
                            <FileDown size={16} aria-hidden="true" />
                        </a>
                    </div>
                </div>
                <div className="hero-study hero-enter">
                    <div className="study-topline">
                        <span className="mono">A CURIOUS MIND</span>
                        <span className="study-cross" aria-hidden="true">
                            +
                        </span>
                    </div>
                    <div className="model-stage">
                        <div className="model-orbit" aria-hidden="true" />
                        <HeroModel />
                    </div>
                    <div className="study-caption">
                        <span>
                            Code meets
                            <br />
                            <strong>a little character.</strong>
                        </span>
                        <ArrowUpRight
                            size={28}
                            strokeWidth={1}
                            aria-hidden="true"
                        />
                    </div>
                </div>
            </div>
            <div className="hero-bottom hero-enter">
                <p>
                    <span className="status-dot" />
                    Currently building at <strong>ZURU Tech India</strong>
                </p>
                <a href="#selected-projects" className="scroll-cue">
                    <span className="mono">SCROLL TO EXPLORE</span>
                    <ArrowDown size={15} aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}
