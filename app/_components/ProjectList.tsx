import SectionTitle from '@/components/SectionTitle';
import { PROJECTS } from '@/lib/data';
import Project from './Project';

export default function ProjectList() {
    return (
        <section
            className="section work-section"
            id="selected-projects"
            aria-label="Selected work"
        >
            <div className="shell">
                <SectionTitle
                    title="Ideas, made real."
                    eyebrow="Selected work"
                    number="01"
                    description="A selection of things I’ve built. From AI-powered tools to real-time experiences."
                />
                <div className="featured-grid">
                    {PROJECTS.slice(0, 2).map((project, index) => (
                        <Project
                            key={project.slug}
                            project={project}
                            index={index}
                            featured
                        />
                    ))}
                </div>
                <div className="archive-heading">
                    <h3>More explorations</h3>
                    <span className="mono">DEVELOPMENT & INTERACTION</span>
                </div>
                <div className="project-archive">
                    {PROJECTS.slice(2).map((project, index) => (
                        <Project
                            key={project.slug}
                            project={project}
                            index={index + 2}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
