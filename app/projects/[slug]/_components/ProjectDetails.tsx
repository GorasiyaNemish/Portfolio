import parse from 'html-react-parser';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { IProject } from '@/types';
import { PROJECTS } from '@/lib/data';

export default function ProjectDetails({ project }: { project: IProject }) {
    const index = PROJECTS.findIndex((item) => item.slug === project.slug);
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    return (
        <article className="project-detail shell">
            <Link href="/#selected-projects" className="text-link project-back">
                <ArrowLeft size={17} aria-hidden="true" />
                All projects
            </Link>
            <header className="project-detail-header">
                <div>
                    <p className="eyebrow">
                        SELECTED WORK{' '}
                        <span className="section-index">/ 0{index + 1}</span>
                    </p>
                    <h1>{project.title}</h1>
                </div>
                <div className="project-detail-actions">
                    {project.sourceCode && (
                        <a
                            className="button button-secondary"
                            href={project.sourceCode}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <Github size={17} aria-hidden="true" />
                            Source code
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            className="button button-primary"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            Visit live site
                            <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                    )}
                </div>
            </header>
            <div className="project-detail-cover" data-reveal="image">
                <Image
                    src={project.longThumbnail}
                    alt={`${project.title} application overview`}
                    fill
                    priority
                    sizes="(max-width: 1200px) 90vw, 1200px"
                />
            </div>
            <div className="project-detail-body">
                <aside className="project-facts">
                    <div>
                        <h2>Year</h2>
                        <p>{project.year}</p>
                    </div>
                    <div>
                        <h2>Tech & technique</h2>
                        <ul className="detail-stack">
                            {project.techStack.map((tech) => (
                                <li key={tech}>{tech}</li>
                            ))}
                        </ul>
                    </div>
                </aside>
                <div className="project-narrative">
                    <section aria-labelledby="overview-title" data-reveal="row">
                        <h2 id="overview-title">The project</h2>
                        <div className="markdown-text">
                            {parse(project.description)}
                        </div>
                    </section>
                    {project.role && (
                        <section aria-labelledby="role-title" data-reveal="row">
                            <h2 id="role-title">My contribution</h2>
                            <div className="markdown-text">
                                {parse(project.role)}
                            </div>
                        </section>
                    )}
                </div>
            </div>
            <section
                className="project-gallery"
                aria-label="Project screenshots"
            >
                <div className="gallery-heading">
                    <h2>A closer look.</h2>
                    <span className="mono">
                        {String(project.images.length).padStart(2, '0')}{' '}
                        {project.images.length === 1
                            ? 'SCREENSHOT'
                            : 'SCREENSHOTS'}
                    </span>
                </div>
                {project.images.map((src, imageIndex) => (
                    <a
                        className="gallery-image"
                        href={src}
                        target="_blank"
                        rel="noreferrer noopener"
                        key={src}
                        data-reveal="image"
                    >
                        <Image
                            src={src}
                            alt={`${project.title} screenshot ${imageIndex + 1}`}
                            width={1600}
                            height={1000}
                            sizes="(max-width: 1200px) 90vw, 1200px"
                            className="gallery-screenshot"
                        />
                        <span className="gallery-open">
                            <ArrowUpRight size={18} aria-hidden="true" />
                            <span className="sr-only">
                                Open screenshot {imageIndex + 1} at full size
                            </span>
                        </span>
                    </a>
                ))}
            </section>
            <Link href={`/projects/${next.slug}`} className="next-project">
                <div>
                    <span className="eyebrow">
                        KEEP EXPLORING / NEXT PROJECT
                    </span>
                    <h2>{next.title}</h2>
                </div>
                <ArrowRight size={36} strokeWidth={1} aria-hidden="true" />
            </Link>
        </article>
    );
}
