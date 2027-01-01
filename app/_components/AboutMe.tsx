import { ArrowUpRight } from 'lucide-react';

export default function AboutMe() {
    return (
        <section
            className="section about-section"
            id="about-me"
            aria-labelledby="about-title"
        >
            <div className="shell about-layout">
                <div className="about-aside">
                    <p className="eyebrow">
                        <span className="section-index">02</span>The person
                        behind the code
                    </p>
                    <div className="about-monogram" aria-hidden="true">
                        ng<span>↗</span>
                    </div>
                    <p className="mono">
                        ENGINEER BY PROFESSION.
                        <br />
                        CREATIVE AT HEART.
                    </p>
                </div>
                <div className="about-copy">
                    <p className="about-intro" data-reveal="row">
                        Hi, I&apos;m Nemish.
                    </p>
                    <h2 id="about-title" data-reveal="heading">
                        Blending code,
                        <br />
                        creativity <span className="serif-accent">& AI.</span>
                    </h2>
                    <p className="about-lead" data-reveal="row">
                        To craft smarter web experiences.
                    </p>
                    <div className="about-body" data-reveal="row">
                        <p>
                            As a software engineer, I craft digital experiences
                            where design meets intelligence. By combining modern
                            web technologies with AI-assisted workflows, I
                            create interfaces that are not just responsive and
                            performant—but adaptive, dynamic and future-ready.
                        </p>
                        <p>
                            A full stack developer specializing in frontend,
                            building high-performance, scalable, and responsive
                            web solutions.
                        </p>
                    </div>
                    <a className="text-link" href="#my-stack">
                        A look inside my toolkit{' '}
                        <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
