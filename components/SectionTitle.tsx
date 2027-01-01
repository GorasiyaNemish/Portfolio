import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    title: string;
    eyebrow?: string;
    number?: string;
    description?: string;
    children?: ReactNode;
    className?: string;
};

export default function SectionTitle({
    title,
    eyebrow,
    number,
    description,
    children,
    className,
}: Props) {
    return (
        <div className={cn('section-heading', className)} data-reveal="heading">
            <div>
                {eyebrow && (
                    <p className="eyebrow">
                        <span className="section-index">{number}</span>
                        {eyebrow}
                    </p>
                )}
                <h2>{title}</h2>
            </div>
            {description && (
                <p className="section-description">{description}</p>
            )}
            {children}
        </div>
    );
}
