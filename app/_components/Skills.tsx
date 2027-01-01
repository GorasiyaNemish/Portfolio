import Image from 'next/image';
import SectionTitle from '@/components/SectionTitle';
import { MY_STACK } from '@/lib/data';

const LABELS: Record<string, string> = {
    frontend: 'Frontend & interaction',
    backend: 'Backend & APIs',
    database: 'Data & persistence',
    tools: 'Tools & workflow',
};

export default function Skills() {
    return (
        <section className="section skills-section" id="my-stack">
            <div className="shell">
                <SectionTitle
                    title="The right tools. Well used."
                    eyebrow="My toolkit"
                    number="03"
                    description="From the interface to the infrastructure. The technologies I work with."
                />
                <div className="stack-list">
                    {Object.entries(MY_STACK).map(([key, items], index) => (
                        <div className="stack-row" key={key} data-reveal="row">
                            <h3>
                                <span className="mono">0{index + 1}</span>
                                {LABELS[key]}
                            </h3>
                            <ul className="skill-items">
                                {items.map((item) => (
                                    <li className="skill-item" key={item.name}>
                                        <Image
                                            src={item.icon}
                                            alt=""
                                            width={22}
                                            height={22}
                                            loading="lazy"
                                        />
                                        <span>{item.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
