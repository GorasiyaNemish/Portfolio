import SectionTitle from '@/components/SectionTitle';

type InfoItem = {
    title: string;
    subtitle: string;
    duration: string;
    location?: string;
    description?: string[];
};
type Props = { id: string; title: string; items: InfoItem[] };

export default function AnimatedListSection({ id, title, items }: Props) {
    const education = id === 'my-education';
    return (
        <section
            className={`section timeline-section ${education ? 'education-section' : 'experience-section'}`}
            id={id}
        >
            <div className="shell timeline-layout">
                <div className="timeline-intro">
                    <SectionTitle
                        title={
                            education
                                ? 'A foundation to build on.'
                                : 'Always building. Always growing.'
                        }
                        eyebrow={title}
                        number={education ? '05' : '04'}
                    />
                    <p className="section-description">
                        {education
                            ? 'The learning behind the work.'
                            : 'My journey through engineering, collaboration, and everything in between.'}
                    </p>
                    {!education && (
                        <a
                            className="text-link"
                            href="/pdf/Nemish Gorasiya Resume.pdf"
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            View full résumé <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>
                <ol className="timeline-list">
                    {items.map((item, index) => (
                        <li
                            className="timeline-item"
                            key={`${item.title}-${index}`}
                            data-reveal="row"
                        >
                            <div className="timeline-meta">
                                <span className="mono">{item.duration}</span>
                                {item.duration.includes('Present') && (
                                    <span className="current-badge">
                                        <span className="status-dot" />
                                        Current
                                    </span>
                                )}
                            </div>
                            <h3>{item.title}</h3>
                            <p className="timeline-company">{item.subtitle}</p>
                            {item.location && (
                                <p className="timeline-location">
                                    {item.location}
                                </p>
                            )}
                            {item.description && (
                                <ul className="education-facts">
                                    {item.description.map((description) => (
                                        <li key={description}>{description}</li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
