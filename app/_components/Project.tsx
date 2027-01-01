import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { IProject } from '@/types';
import { getProjectSummary } from '@/lib/utils';

type Props = { index: number; project: IProject; featured?: boolean };

export default function Project({ index, project, featured = false }: Props) {
    if (!featured) {
        return (
            <Link
                href={`/projects/${project.slug}`}
                className="archive-project"
                data-reveal="row"
            >
                <span className="archive-index mono" aria-hidden="true">
                    0{index + 1}
                </span>
                <div className="archive-thumbnail">
                    <Image
                        src={project.thumbnail}
                        alt={`${project.title} interface preview`}
                        fill
                        sizes="(max-width: 600px) 88px, 144px"
                    />
                </div>
                <div className="archive-info">
                    <h3>{project.title}</h3>
                    <div className="project-stack">
                        {project.techStack.slice(0, 3).map((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}
                    </div>
                </div>
                <span className="archive-year mono">{project.year}</span>
                <span className="project-arrow">
                    <ArrowUpRight
                        size={23}
                        strokeWidth={1.5}
                        aria-hidden="true"
                    />
                    <span className="sr-only">
                        View {project.title} project
                    </span>
                </span>
            </Link>
        );
    }

    return (
        <article
            className={`featured-project featured-project-${index + 1}`}
            data-reveal="image"
            data-delay={index * 0.1}
        >
            <Link href={`/projects/${project.slug}`} className="featured-link">
                <div className="featured-preview">
                    <div className="project-preview-label">
                        <span className="mono">
                            0{index + 1} /{' '}
                            {index === 0
                                ? 'AI & BRAND IDENTITY'
                                : 'REAL-TIME COLLABORATION'}
                        </span>
                        <ArrowUpRight size={20} aria-hidden="true" />
                    </div>
                    <div className="browser-frame">
                        <div className="browser-toolbar" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                            <span className="browser-address">
                                {project.title.toLowerCase()}
                            </span>
                        </div>
                        <div className="browser-image">
                            <Image
                                src={project.thumbnail}
                                alt={`${project.title} — application interface`}
                                fill
                                sizes="(max-width: 700px) 90vw, (max-width: 1200px) 45vw, 600px"
                            />
                        </div>
                    </div>
                    <span className="preview-cta">
                        Explore project{' '}
                        <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                </div>
                <div className="featured-info">
                    <div>
                        <span className="mono project-year">
                            {project.year} / FULL STACK DEVELOPMENT
                        </span>
                        <h3>{project.title}</h3>
                    </div>
                    <span className="project-arrow">
                        <ArrowUpRight
                            size={25}
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                    </span>
                </div>
                <p className="project-summary">
                    {getProjectSummary(project.description)}
                </p>
                <div className="project-stack">
                    {project.techStack.slice(0, 4).map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>
            </Link>
        </article>
    );
}
